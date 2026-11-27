"""
Académie SaaS — serveur Python (Flask)

Routes
  GET  /                 interface (static/index.html)
  GET  /config.js        configuration PUBLIQUE pour le navigateur
  GET  /api/catalog      paliers + liste des leçons (sans contenu payant)
  GET  /api/lessons/<id> contenu complet d'une leçon (gratuite, ou achat vérifié)
  GET  /api/me           achats + progression de l'utilisateur connecté
  POST /api/progress     marquer une leçon terminée / non terminée
  POST /webhook/stripe   Stripe -> enregistre l'achat dans Supabase
  GET  /healthz          sonde Render
"""
import hmac
import json
import os
import pathlib
import time
from functools import wraps

import requests
import stripe
from dotenv import load_dotenv
from flask import Flask, Response, g, jsonify, request, send_from_directory

load_dotenv()
BASE = pathlib.Path(__file__).parent

# ─── Configuration (variables d'environnement) ──────────────────────────────
SUPABASE_URL = os.getenv("SUPABASE_URL", "").rstrip("/")
SUPABASE_ANON_KEY = os.getenv("SUPABASE_ANON_KEY", "")            # publique
SUPABASE_SERVICE_ROLE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")  # SECRÈTE
STRIPE_SECRET_KEY = os.getenv("STRIPE_SECRET_KEY", "")            # SECRÈTE
STRIPE_WEBHOOK_SECRET = os.getenv("STRIPE_WEBHOOK_SECRET", "")    # SECRÈTE
SITE_NAME = os.getenv("SITE_NAME", "Académie SaaS")
# Code d'accès libre (propriétaire / testeurs) : débloque toutes les leçons. Vide = désactivé.
PREVIEW_CODE = os.getenv("PREVIEW_CODE", "").strip()

LEVEL_IDS = ("debutant", "intermediaire", "expert", "avance", "pack")
# URL publique de chaque lien de paiement (https://buy.stripe.com/...)
PAYMENT_LINK_URLS = {k: os.getenv(f"STRIPE_LINK_URL_{k.upper()}", "") for k in LEVEL_IDS}
# ID de chaque lien (plink_...) -> palier, pour le webhook
LEVEL_BY_PAYMENT_LINK = {
    os.getenv(f"STRIPE_LINK_ID_{k.upper()}"): k
    for k in LEVEL_IDS if os.getenv(f"STRIPE_LINK_ID_{k.upper()}")
}

stripe.api_key = STRIPE_SECRET_KEY
SUPABASE_OK = bool(SUPABASE_URL and SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY)

app = Flask(__name__, static_folder="static", static_url_path="/static")
app.config["MAX_CONTENT_LENGTH"] = 1 * 1024 * 1024


# ─── Accès Supabase (API REST PostgREST, clé service_role côté serveur) ─────
def sb(method, path, **kw):
    headers = {
        "apikey": SUPABASE_SERVICE_ROLE_KEY,
        "Authorization": f"Bearer {SUPABASE_SERVICE_ROLE_KEY}",
        "Content-Type": "application/json",
        **kw.pop("headers", {}),
    }
    r = requests.request(method, f"{SUPABASE_URL}/rest/v1/{path}", headers=headers, timeout=8, **kw)
    r.raise_for_status()
    return r.json() if r.content else None


# Contenu : depuis Supabase (modifiable sans redéployer), sinon depuis le JSON local
_cache = {"t": 0, "data": None}


def content():
    if _cache["data"] and time.time() - _cache["t"] < 60:
        return _cache["data"]
    if SUPABASE_OK:
        levels = sb("GET", "levels?select=*&order=position")
        lessons = sb("GET", "lessons?select=*&order=level_id,position")
        data = {"levels": levels, "lessons": lessons}
    else:
        data = json.loads((BASE / "content" / "courses.json").read_text(encoding="utf-8"))
    _cache.update(t=time.time(), data=data)
    return data


def lesson_public(l):
    """Ce que tout le monde peut voir d'une leçon (catalogue)."""
    return {k: l[k] for k in ("id", "level_id", "position", "title", "minutes", "is_free", "summary")}


# ─── Authentification : on vérifie le JWT auprès de Supabase ────────────────
def current_user():
    auth = request.headers.get("Authorization", "")
    if not (SUPABASE_OK and auth.startswith("Bearer ")):
        return None
    try:
        r = requests.get(f"{SUPABASE_URL}/auth/v1/user",
                         headers={"apikey": SUPABASE_ANON_KEY, "Authorization": auth}, timeout=5)
        return r.json() if r.ok else None
    except requests.RequestException:
        return None


def login_required(f):
    @wraps(f)
    def wrapper(*a, **kw):
        g.user = current_user()
        if not g.user:
            return jsonify(error="Connexion requise"), 401
        return f(*a, **kw)
    return wrapper


def preview_ok(code=None):
    code = (code if code is not None else request.headers.get("X-Preview-Code", "")).strip().upper()
    return bool(PREVIEW_CODE) and hmac.compare_digest(code.encode(), PREVIEW_CODE.upper().encode())


def owned_levels(user_id):
    rows = sb("GET", f"purchases?select=level_id&user_id=eq.{user_id}")
    owned = {r["level_id"] for r in rows}
    if "pack" in owned:
        owned |= {"debutant", "intermediaire", "expert", "avance"}
    return owned


# ─── Pages ──────────────────────────────────────────────────────────────────
@app.get("/")
def index():
    resp = send_from_directory(BASE / "static", "index.html")
    resp.headers["Cache-Control"] = "no-cache"   # toujours la dernière version
    return resp


@app.get("/config.js")
def config_js():
    cfg = {
        "siteName": SITE_NAME,
        "supabaseUrl": SUPABASE_URL,
        "supabaseAnonKey": SUPABASE_ANON_KEY,   # clé publique : OK ici
        "paymentLinks": PAYMENT_LINK_URLS,
    }
    js = "window.APP_CONFIG = " + json.dumps(cfg) + ";"
    return Response(js, mimetype="application/javascript", headers={"Cache-Control": "no-store"})


@app.get("/healthz")
def healthz():
    return jsonify(status="ok", supabase=SUPABASE_OK, stripe=bool(STRIPE_SECRET_KEY))


# ─── API ────────────────────────────────────────────────────────────────────
@app.get("/api/catalog")
def catalog():
    data = content()
    return jsonify(levels=data["levels"], pack=data.get("pack"),
                   lessons=[lesson_public(l) for l in data["lessons"]])


_assistant = None


@app.get("/api/assistant")
def assistant():
    """Base de connaissances du chatbot (erreurs + solutions + questions de cours)."""
    global _assistant
    if _assistant is None:
        data = json.loads((BASE / "content" / "courses.json").read_text(encoding="utf-8"))
        _assistant = data.get("assistant", {"categories": [], "entries": []})
    return jsonify(_assistant)


@app.get("/api/lessons/<lesson_id>")
def get_lesson(lesson_id):
    lesson = next((l for l in content()["lessons"] if l["id"] == lesson_id), None)
    if not lesson:
        return jsonify(error="Leçon introuvable"), 404
    if not lesson["is_free"] and not preview_ok():
        user = current_user()
        if not user:
            return jsonify(error="Connexion requise", level=lesson["level_id"]), 401
        if lesson["level_id"] not in owned_levels(user["id"]):
            return jsonify(error="Palier non acheté", level=lesson["level_id"]), 403
    return jsonify(lesson)


@app.post("/api/preview")
def preview():
    body = request.get_json(silent=True) or {}
    time.sleep(0.5)   # freine les essais à répétition
    if preview_ok(str(body.get("code", ""))[:64]):
        return jsonify(ok=True)
    return jsonify(ok=False, error="Code invalide"), 403


@app.get("/api/me")
@login_required
def me():
    uid = g.user["id"]
    done = sb("GET", f"progress?select=lesson_id&user_id=eq.{uid}")
    return jsonify(id=uid, email=g.user.get("email"),
                   owned=sorted(owned_levels(uid)),
                   completed=[d["lesson_id"] for d in done])


@app.post("/api/progress")
@login_required
def progress():
    body = request.get_json(silent=True) or {}
    lesson_id = str(body.get("lesson_id", ""))[:100]
    if not any(l["id"] == lesson_id for l in content()["lessons"]):
        return jsonify(error="Leçon inconnue"), 400
    uid = g.user["id"]
    if body.get("done", True):
        sb("POST", "progress", json={"user_id": uid, "lesson_id": lesson_id},
           headers={"Prefer": "resolution=ignore-duplicates"})
    else:
        sb("DELETE", f"progress?user_id=eq.{uid}&lesson_id=eq.{lesson_id}")
    return jsonify(ok=True)


# ─── Webhook Stripe : paiement réussi -> accès débloqué ─────────────────────
def find_user_id_by_email(email):
    if not email:
        return None
    rows = sb("GET", "profiles?select=id&email=eq." + requests.utils.quote(email.lower()))
    return rows[0]["id"] if rows else None


@app.post("/webhook/stripe")
def stripe_webhook():
    payload = request.get_data()
    sig = request.headers.get("Stripe-Signature", "")
    try:
        event = stripe.Webhook.construct_event(payload, sig, STRIPE_WEBHOOK_SECRET)
    except (ValueError, stripe.error.SignatureVerificationError):
        return jsonify(error="Signature invalide"), 400

    if event["type"] in ("checkout.session.completed", "checkout.session.async_payment_succeeded"):
        s = event["data"]["object"]
        if s.get("payment_status") != "paid":
            return jsonify(received=True, note="paiement en attente")
        level = LEVEL_BY_PAYMENT_LINK.get(s.get("payment_link"))
        email = (s.get("customer_details") or {}).get("email")
        user_id = s.get("client_reference_id") or find_user_id_by_email(email)
        if not (level and user_id):
            app.logger.error("Achat non rattaché : session=%s level=%s user=%s email=%s",
                             s.get("id"), level, user_id, email)
            return jsonify(received=True, warning="achat non rattaché"), 200
        sb("POST", "purchases?on_conflict=user_id,level_id",
           json={"user_id": user_id, "level_id": level, "stripe_session_id": s["id"],
                 "amount_total": s.get("amount_total"), "currency": s.get("currency")},
           headers={"Prefer": "resolution=ignore-duplicates"})
        app.logger.info("Accès %s débloqué pour %s", level, user_id)
    return jsonify(received=True)


# ─── En-têtes de sécurité ───────────────────────────────────────────────────
@app.after_request
def security_headers(resp):
    resp.headers["X-Content-Type-Options"] = "nosniff"
    resp.headers["X-Frame-Options"] = "DENY"
    resp.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    if request.is_secure or request.headers.get("X-Forwarded-Proto") == "https":
        resp.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
    return resp


if __name__ == "__main__":
    app.run(debug=True, port=int(os.getenv("PORT", 5000)))
