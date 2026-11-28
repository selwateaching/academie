"""Paiement des offres : Stripe Checkout (cartes) et Chargily Pay v2 (Edahabia / CIB, dinars).

Principes de sécurité :
- les clés secrètes viennent uniquement de variables d'environnement (jamais du navigateur ni du dépôt) ;
- le montant est calculé côté serveur à partir de la configuration, jamais reçu du client ;
- l'accès n'est donné qu'après avoir REDEMANDÉ l'état du paiement au prestataire (le contenu d'un webhook n'est jamais cru tel quel) ;
- les webhooks sont en plus vérifiés par signature quand le secret est configuré.

À VÉRIFIER avec les documentations officielles et des clés de TEST avant toute mise en production :
adresses, noms de champs et formats ont été écrits d'après la documentation publique, sans appel réel depuis l'environnement de développement.
"""
import hashlib
import hmac
import os
import time

import requests

STRIPE_API = os.environ.get("STRIPE_API_BASE", "https://api.stripe.com/v1")  # surchargeable pour les tests locaux
CHARGILY_BASE = {"test": "https://pay.chargily.net/test/api/v2", "live": "https://pay.chargily.net/api/v2"}


class PaymentError(Exception):
    pass


def enabled():
    """Prestataires utilisables (clé présente)."""
    return {"stripe": bool(os.environ.get("STRIPE_SECRET_KEY")), "chargily": bool(os.environ.get("CHARGILY_SECRET_KEY"))}


# ------------------------------------------------------------------ Stripe
def _stripe_headers():
    key = os.environ.get("STRIPE_SECRET_KEY", "")
    if not key:
        raise PaymentError("STRIPE_SECRET_KEY manquante")
    return {"Authorization": f"Bearer {key}"}


def stripe_create(amount_cents, currency, name, success_url, cancel_url, payment_id, email):
    data = {
        "mode": "payment", "success_url": success_url, "cancel_url": cancel_url, "client_reference_id": str(payment_id),
        "customer_email": email, "metadata[payment_id]": str(payment_id), "locale": "fr",
        "line_items[0][quantity]": "1", "line_items[0][price_data][currency]": currency,
        "line_items[0][price_data][unit_amount]": str(int(amount_cents)), "line_items[0][price_data][product_data][name]": name,
    }
    r = requests.post(f"{STRIPE_API}/checkout/sessions", data=data, headers=_stripe_headers(), timeout=20)
    if r.status_code >= 300:
        raise PaymentError(f"Stripe a répondu {r.status_code}")
    j = r.json()
    return {"id": j["id"], "url": j["url"]}


def stripe_status(session_id):
    """'paid' | 'unpaid' | 'expired' ; relu auprès de Stripe."""
    r = requests.get(f"{STRIPE_API}/checkout/sessions/{session_id}", headers=_stripe_headers(), timeout=20)
    if r.status_code >= 300:
        raise PaymentError(f"Stripe a répondu {r.status_code}")
    j = r.json()
    if j.get("payment_status") == "paid":
        return "paid"
    return "expired" if j.get("status") == "expired" else "unpaid"


def stripe_valid_signature(raw_body, header, tolerance=300, now=None):
    secret = os.environ.get("STRIPE_WEBHOOK_SECRET", "")
    if not secret or not header:
        return False
    parts = dict(p.split("=", 1) for p in header.split(",") if "=" in p)
    try:
        t = int(parts.get("t", ""))
    except ValueError:
        return False
    if abs((now or time.time()) - t) > tolerance:
        return False
    expected = hmac.new(secret.encode(), f"{t}.".encode() + raw_body, hashlib.sha256).hexdigest()
    return any(hmac.compare_digest(expected, v) for k, v in (p.split("=", 1) for p in header.split(",") if "=" in p) if k == "v1")


# ------------------------------------------------------------------ Chargily
def _chargily_base():
    if os.environ.get("CHARGILY_API_BASE"):
        return os.environ["CHARGILY_API_BASE"]
    return CHARGILY_BASE["live" if os.environ.get("CHARGILY_MODE", "test") == "live" else "test"]


def _chargily_headers():
    key = os.environ.get("CHARGILY_SECRET_KEY", "")
    if not key:
        raise PaymentError("CHARGILY_SECRET_KEY manquante")
    return {"Authorization": f"Bearer {key}", "Content-Type": "application/json"}


def chargily_create(amount_da, success_url, failure_url, webhook_url, description, payment_id, method=None):
    body = {"amount": int(amount_da), "currency": "dzd", "success_url": success_url, "failure_url": failure_url,
            "webhook_endpoint": webhook_url, "description": description, "locale": "fr", "metadata": {"payment_id": str(payment_id)}}
    if method in ("cib", "edahabia"):
        body["payment_method"] = method
    r = requests.post(_chargily_base() + "/checkouts", json=body, headers=_chargily_headers(), timeout=20)
    if r.status_code >= 300:
        raise PaymentError(f"Chargily a répondu {r.status_code}")
    j = r.json()
    return {"id": j["id"], "url": j["checkout_url"]}


def chargily_status(checkout_id):
    r = requests.get(f"{_chargily_base()}/checkouts/{checkout_id}", headers=_chargily_headers(), timeout=20)
    if r.status_code >= 300:
        raise PaymentError(f"Chargily a répondu {r.status_code}")
    s = str(r.json().get("status", ""))
    return "paid" if s == "paid" else "failed" if s in ("failed", "canceled", "expired") else "unpaid"


def chargily_valid_signature(raw_body, header):
    key = os.environ.get("CHARGILY_SECRET_KEY", "")
    if not key or not header:
        return False
    return hmac.compare_digest(hmac.new(key.encode(), raw_body, hashlib.sha256).hexdigest(), header.strip())
