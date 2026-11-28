import hashlib
import hmac
import json
import time

import pytest

import payments
from test_server import H, app, make_app, post, register  # noqa: F401  (fixtures partagées)

STRIPE_ENV = dict(PAID_ACCESS="1", STRIPE_SECRET_KEY="sk_test_x", STRIPE_WEBHOOK_SECRET="whsec_test", PRICE_MAKE_EUR="490", PRICE_N8N_EUR="590", PRICE_EXPERT_EUR="990")
CHARGILY_ENV = dict(PAID_ACCESS="1", CHARGILY_SECRET_KEY="chargily_test_x", PRICE_MAKE_DZD="49000", PRICE_EXPERT_DZD="99000")


class Fake:
    def __init__(self, monkeypatch):
        self.created, self.status = [], "unpaid"
        monkeypatch.setattr(payments, "stripe_create", self.stripe_create)
        monkeypatch.setattr(payments, "stripe_status", lambda sid: self.status)
        monkeypatch.setattr(payments, "chargily_create", self.chargily_create)
        monkeypatch.setattr(payments, "chargily_status", lambda cid: self.status)

    def stripe_create(self, amount_cents, currency, name, success_url, cancel_url, payment_id, email):
        self.created.append(("stripe", amount_cents, currency, success_url, payment_id, email))
        return {"id": f"cs_{payment_id}", "url": "https://checkout.stripe.test/pay"}

    def chargily_create(self, amount_da, success_url, failure_url, webhook_url, description, payment_id, method=None):
        self.created.append(("chargily", amount_da, method, success_url, webhook_url))
        return {"id": f"ch_{payment_id}", "url": "https://pay.chargily.test/checkout"}


@pytest.fixture()
def fake(monkeypatch):
    return Fake(monkeypatch)


def test_offers_expose_only_configured_providers(make_app):
    app = make_app(PAID_ACCESS="1", STRIPE_SECRET_KEY="sk_test_x", PRICE_MAKE_EUR="490", CHARGILY_SECRET_KEY="k", PRICE_N8N_DZD="59000")
    cfg = app.test_client().get("/api/config").json
    offers = {o["id"]: o for o in cfg["offers"]}
    assert offers["make"]["providers"] == ["stripe"] and offers["n8n"]["providers"] == ["chargily"] and offers["expert"]["providers"] == []
    assert offers["make"]["price"] == "490 €" and "59 000 DA" in offers["n8n"]["price"]
    assert cfg["demo_upgrade"] is False and cfg["payment_test"] is True


def test_stripe_flow_unlocks_only_after_provider_confirms(make_app, fake):
    app = make_app(**STRIPE_ENV)
    register(app)                                    # admin
    c, _ = register(app, "b@exemple.fr", "Bia Cliente")
    assert c.get("/api/lessons/k2-l1").status_code == 402
    r = post(c, "/api/checkout", {"plan": "make", "provider": "stripe", "amount": 1})      # montant du client ignoré
    assert r.status_code == 200 and r.json["url"].startswith("https://checkout.stripe.test")
    kind, cents, cur, success, pid, email = fake.created[0]
    assert (cents, cur, email) == (49000, "eur", "b@exemple.fr") and success.endswith(f"/#/paiement/{pid}")
    assert c.get(f"/api/payments/{pid}/confirm").json["status"] == "pending"
    assert c.get("/api/lessons/k2-l1").status_code == 402                                    # pas encore payé
    fake.status = "paid"
    ok = c.get(f"/api/payments/{pid}/confirm").json
    assert ok["status"] == "paid" and ok["plan"] == "make"
    assert c.get("/api/lessons/k2-l1").status_code == 200 and c.get("/api/lessons/n2-l1").status_code == 402
    assert c.get(f"/api/payments/{pid}/confirm").json["plan"] == "make"                       # idempotent


def test_buying_two_offers_combines_and_expert_dominates(make_app, fake):
    app = make_app(**STRIPE_ENV)
    register(app)
    c, _ = register(app, "b@exemple.fr", "Bia Cliente")
    fake.status = "paid"
    for plan in ("make", "n8n"):
        pid = post(c, "/api/checkout", {"plan": plan, "provider": "stripe"}).json["payment"]
        c.get(f"/api/payments/{pid}/confirm")
    assert c.get("/api/me").json["user"]["plan"] == "make,n8n"
    assert c.get("/api/lessons/k2-l1").status_code == 200 and c.get("/api/lessons/n2-l1").status_code == 200 and c.get("/api/lessons/p2-l1").status_code == 402
    assert post(c, "/api/checkout", {"plan": "make", "provider": "stripe"}).status_code == 400    # déjà acquis
    pid = post(c, "/api/checkout", {"plan": "expert", "provider": "stripe"}).json["payment"]
    c.get(f"/api/payments/{pid}/confirm")
    assert c.get("/api/me").json["user"]["plan"] == "expert" and c.get("/api/lessons/p2-l1").status_code == 200
    assert post(c, "/api/checkout", {"plan": "n8n", "provider": "stripe"}).status_code == 400


def test_cannot_confirm_someone_elses_payment(make_app, fake):
    app = make_app(**STRIPE_ENV)
    register(app)
    a, _ = register(app, "alex@exemple.fr", "Alex")
    b, _ = register(app, "b@exemple.fr", "Bia")
    pid = post(a, "/api/checkout", {"plan": "make", "provider": "stripe"}).json["payment"]
    fake.status = "paid"
    assert b.get(f"/api/payments/{pid}/confirm").status_code == 404
    assert b.get("/api/lessons/k2-l1").status_code == 402


def test_provider_must_be_configured_for_that_offer(make_app, fake):
    app = make_app(**STRIPE_ENV)
    register(app)
    c, _ = register(app, "b@exemple.fr", "Bia")
    assert post(c, "/api/checkout", {"plan": "make", "provider": "chargily"}).status_code == 400
    assert post(c, "/api/checkout", {"plan": "nope", "provider": "stripe"}).status_code == 400
    assert post(app.test_client(), "/api/checkout", {"plan": "make", "provider": "stripe"}).status_code == 401


def test_provider_failure_is_reported_and_marked_failed(make_app, monkeypatch):
    app = make_app(**STRIPE_ENV)
    register(app)
    c, _ = register(app, "b@exemple.fr", "Bia")

    def boom(*a, **k):
        raise payments.PaymentError("Stripe a répondu 401")
    monkeypatch.setattr(payments, "stripe_create", boom)
    r = post(c, "/api/checkout", {"plan": "make", "provider": "stripe"})
    assert r.status_code == 502 and "401" not in r.json["error"]
    admin = app.test_client()
    post(admin, "/api/login", {"email": "a@exemple.fr", "password": "motdepasse1"})
    assert c.get("/api/lessons/k2-l1").status_code == 402


def test_stripe_webhook_signature(make_app, fake):
    app = make_app(**STRIPE_ENV)
    register(app)
    c, _ = register(app, "b@exemple.fr", "Bia")
    pid = post(c, "/api/checkout", {"plan": "make", "provider": "stripe"}).json["payment"]
    fake.status = "paid"
    body = json.dumps({"type": "checkout.session.completed", "data": {"object": {"id": f"cs_{pid}"}}}).encode()

    def sign(ts, secret="whsec_test"):
        return f"t={ts},v1=" + hmac.new(secret.encode(), f"{ts}.".encode() + body, hashlib.sha256).hexdigest()
    wh = app.test_client()
    hdr = {"Content-Type": "application/json"}
    assert wh.post("/api/webhook/stripe", data=body, headers={**hdr, "Stripe-Signature": "t=1,v1=00"}).status_code == 403
    assert wh.post("/api/webhook/stripe", data=body, headers=hdr).status_code == 403                              # sans signature
    assert wh.post("/api/webhook/stripe", data=body, headers={**hdr, "Stripe-Signature": sign(int(time.time()) - 4000)}).status_code == 403  # rejeu
    assert wh.post("/api/webhook/stripe", data=body, headers={**hdr, "Stripe-Signature": sign(int(time.time()), "autre")}).status_code == 403
    assert c.get("/api/lessons/k2-l1").status_code == 402
    assert wh.post("/api/webhook/stripe", data=body, headers={**hdr, "Stripe-Signature": sign(int(time.time()))}).status_code == 200
    assert c.get("/api/lessons/k2-l1").status_code == 200


def test_webhook_for_unpaid_session_does_not_unlock(make_app, fake):
    app = make_app(**STRIPE_ENV)
    register(app)
    c, _ = register(app, "b@exemple.fr", "Bia")
    pid = post(c, "/api/checkout", {"plan": "make", "provider": "stripe"}).json["payment"]
    body = json.dumps({"type": "checkout.session.completed", "data": {"object": {"id": f"cs_{pid}"}}}).encode()
    ts = int(time.time())
    sig = f"t={ts},v1=" + hmac.new(b"whsec_test", f"{ts}.".encode() + body, hashlib.sha256).hexdigest()
    app.test_client().post("/api/webhook/stripe", data=body, headers={"Content-Type": "application/json", "Stripe-Signature": sig})
    assert c.get("/api/lessons/k2-l1").status_code == 402                       # le prestataire dit « unpaid » : rien ne s'ouvre


def test_chargily_flow_and_webhook(make_app, fake):
    app = make_app(**CHARGILY_ENV)
    register(app)
    c, _ = register(app, "b@exemple.fr", "Bia")
    r = post(c, "/api/checkout", {"plan": "make", "provider": "chargily", "method": "edahabia"})
    assert r.status_code == 200
    kind, da, method, success, webhook = fake.created[0]
    assert (da, method) == (49000, "edahabia") and webhook.endswith("/api/webhook/chargily")
    pid = r.json["payment"]
    body = json.dumps({"data": {"id": f"ch_{pid}"}}).encode()
    good = hmac.new(b"chargily_test_x", body, hashlib.sha256).hexdigest()
    wh = app.test_client()
    assert wh.post("/api/webhook/chargily", data=body, headers={"signature": "bad", "Content-Type": "application/json"}).status_code == 403
    fake.status = "paid"
    assert wh.post("/api/webhook/chargily", data=body, headers={"signature": good, "Content-Type": "application/json"}).status_code == 200
    assert c.get("/api/lessons/k2-l1").status_code == 200


def test_demo_upgrade_disabled_when_a_provider_is_configured(make_app):
    app = make_app(**STRIPE_ENV)
    register(app)
    c, _ = register(app, "b@exemple.fr", "Bia")
    assert post(c, "/api/upgrade", {"plan": "expert"}).status_code == 403
    app2 = make_app(PAID_ACCESS="1", DEMO_PAYMENTS="0")   # même base de test : autres adresses
    register(app2, "z@exemple.fr", "Zed")                 # le premier inscrit d'une base vide devient administrateur
    c2, _ = register(app2, "d@exemple.fr", "Dina")
    assert post(c2, "/api/upgrade", {"plan": "expert"}).status_code == 403
    assert c2.get("/api/lessons/n2-l1").status_code == 402


def test_admin_payments_list(make_app, fake):
    app = make_app(**STRIPE_ENV)
    admin, _ = register(app)
    c, _ = register(app, "b@exemple.fr", "Bia")
    pid = post(c, "/api/checkout", {"plan": "n8n", "provider": "stripe"}).json["payment"]
    fake.status = "paid"
    c.get(f"/api/payments/{pid}/confirm")
    rows = admin.get("/api/admin/payments").json
    assert rows[0]["email"] == "b@exemple.fr" and rows[0]["amount"] == 590 and rows[0]["currency"] == "EUR" and rows[0]["status"] == "paid"
    assert c.get("/api/admin/payments").status_code == 403


def test_stripe_signature_helper_edge_cases(monkeypatch):
    monkeypatch.setenv("STRIPE_WEBHOOK_SECRET", "s")
    assert not payments.stripe_valid_signature(b"x", "")
    assert not payments.stripe_valid_signature(b"x", "garbage")
    assert not payments.stripe_valid_signature(b"x", "t=abc,v1=00")
    t = int(time.time())
    good = "t=%d,v1=%s" % (t, hmac.new(b"s", f"{t}.".encode() + b"x", hashlib.sha256).hexdigest())
    assert payments.stripe_valid_signature(b"x", good) and not payments.stripe_valid_signature(b"y", good)
    monkeypatch.delenv("STRIPE_WEBHOOK_SECRET")
    assert not payments.stripe_valid_signature(b"x", good)
