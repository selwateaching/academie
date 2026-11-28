"""AutomaLab — plateforme de formation n8n / Make pour automatiser les tâches administratives.

Local :   python3 server.py          (SQLite, tout est ouvert)
Render :  gunicorn server:app        (PostgreSQL via DATABASE_URL, voir ../render.yaml)

Variables d'environnement (toutes facultatives en local) :
  SECRET_KEY          clé des sessions (obligatoire en production)
  DATABASE_URL        PostgreSQL (fournie par Render) ; sinon SQLite automa.db
  BRAND_NAME          nom affiché (marque blanche du client), défaut « AutomaLab »
  BRAND_TAGLINE       slogan de la page d'accueil
  BRAND_COLOR         couleur principale (#rrggbb)
  CERT_ISSUER         nom de l'organisme qui délivre les certificats (défaut = BRAND_NAME)
  CONTACT_EMAIL       adresse affichée pour le support
  ADMIN_EMAILS        e-mails des administrateurs (séparés par des virgules)
  ADMIN_RESET_PASSWORD  mot de passe de secours appliqué aux comptes de ADMIN_EMAILS au démarrage (puis à supprimer)
  PAID_ACCESS         1 = seul le 1er module de chaque parcours est gratuit (plan « pro » pour le reste) ; 0 (défaut) = tout ouvert
  OPEN_REGISTRATION   0 = inscription uniquement avec un code d'organisation valide ; 1 (défaut) = libre
  ANTHROPIC_API_KEY   active le coach IA (bouton « Demander au coach »)
  COACH_MODEL         modèle du coach (défaut claude-haiku-5-5)
  COACH_DAILY_LIMIT   questions/jour/compte (défaut 15)
"""
import csv
import io
import json
import math
import os
import random
import re
import secrets
import string
import threading
import time
from collections import defaultdict, deque
from datetime import datetime, timedelta, timezone

from flask import Flask, Response, abort, jsonify, request, send_from_directory, session
from sqlalchemy import delete, func, insert, select, update
from werkzeug.middleware.proxy_fix import ProxyFix
from werkzeug.security import check_password_hash, generate_password_hash

import content
import grading
import n8n_export
import payments
import store as db
from content import catalog
from content.skills import RUBRIC as SKILLS_RUBRIC, SKILLS

ROOT = os.path.dirname(os.path.abspath(__file__))
STATIC = os.path.join(ROOT, "static")
EMAIL_RE = re.compile(r"^[^@\s]{1,64}@[^@\s]{1,190}\.[^@\s]{2,}$")
CODE_RE = re.compile(r"^[A-Za-z0-9\-]{3,24}$")

LEVELS = [(0, "Curieux·se"), (100, "Apprenti·e"), (300, "Automaticien·ne"), (700, "Architecte de flux"),
          (1500, "Expert·e"), (3000, "Maître des flux")]
XP_BY_TYPE = {"qcm": 10, "tf": 8, "fill": 15, "match": 15, "order": 15, "expr": 20, "debug": 25, "build": 50}
XP_LESSON = 5
XP_EXAM = 100
XP_CERT = 200

BADGES = {
    "first_step": ("🚀", "Premier pas", "Réussir un premier exercice"),
    "builder_5": ("🧩", "Bâtisseur", "Réussir 5 scénarios dans le constructeur"),
    "builder_all": ("🏗️", "Chef de chantier", f"Réussir les {len(content.RECIPES) * 2} missions du simulateur"),
    "streak_3": ("🔥", "Régulier", "3 jours d'activité d'affilée"),
    "streak_7": ("🌋", "Infatigable", "7 jours d'activité d'affilée"),
    "no_hint_10": ("🧠", "Sans filet", "10 exercices réussis sans indice"),
    "xp_500": ("⭐", "500 XP", "Atteindre 500 points d'expérience"),
    "xp_2000": ("🌟", "2000 XP", "Atteindre 2000 points d'expérience"),
    "lessons_10": ("📚", "Studieux", "Lire 10 leçons"),
    "exam_ace": ("🏆", "Excellence", "Obtenir 95 % ou plus à un examen"),
    "both_tools": ("🔀", "Bilingue", "Réussir les examens n8n ET Make"),
    "certified": ("🎓", "Certifié·e", "Obtenir un certificat"),
}


def now():
    return datetime.now(timezone.utc).replace(tzinfo=None)


def today():
    return now().strftime("%Y-%m-%d")


def level_info(xp):
    idx = max(i for i, (t, _) in enumerate(LEVELS) if xp >= t)
    cur = LEVELS[idx][0]
    nxt = LEVELS[idx + 1][0] if idx + 1 < len(LEVELS) else None
    return {"level": idx + 1, "title": LEVELS[idx][1], "xp": xp, "from": cur, "to": nxt,
            "pct": 100 if nxt is None else round((xp - cur) * 100 / (nxt - cur))}


def create_app(db_url=None):
    app = Flask(__name__, static_folder=None)
    app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1, x_proto=1, x_host=1)
    key = os.environ.get("SECRET_KEY")
    if not key:
        key = secrets.token_hex(32)
        print("[automa] SECRET_KEY absente : clé temporaire (les sessions sont perdues au redémarrage).")
    app.config.update(SECRET_KEY=key, SESSION_COOKIE_HTTPONLY=True, SESSION_COOKIE_SAMESITE="Lax",
                      SESSION_COOKIE_SECURE=bool(os.environ.get("RENDER") or os.environ.get("COOKIE_SECURE")),
                      PERMANENT_SESSION_LIFETIME=timedelta(days=30), MAX_CONTENT_LENGTH=200_000)
    engine = db.make_engine(db_url)
    problems = content.validate()
    if problems:
        raise RuntimeError("Contenu pédagogique invalide : " + "; ".join(problems[:5]))

    env = os.environ.get
    brand = {"name": env("BRAND_NAME", "AutomaLab"), "color": env("BRAND_COLOR", "#2dd4bf"),
             "tagline": env("BRAND_TAGLINE", "Apprenez n8n et Make en construisant de vrais scénarios administratifs."),
             "issuer": env("CERT_ISSUER") or env("BRAND_NAME", "AutomaLab"), "contact": env("CONTACT_EMAIL", "contact@exemple.fr")}
    if not re.fullmatch(r"#[0-9a-fA-F]{6}", brand["color"]):
        brand["color"] = "#2dd4bf"
    paid = env("PAID_ACCESS", "0") == "1"
    open_reg = env("OPEN_REGISTRATION", "1") != "0"
    admin_emails = {e.strip().lower() for e in env("ADMIN_EMAILS", "").split(",") if e.strip()}
    coach_on = bool(env("ANTHROPIC_API_KEY"))
    coach_limit = int(env("COACH_DAILY_LIMIT", "15"))
    FREE_MODULES = {"m-f1", "m-k1", "m-at1", "m-n1", "m-a1", "m-x1", "m-p1"}
    ALL_TRACKS = {t["id"] for t in content.TRACKS}
    OFFERS = {
        "make": {"title": "Automatisation avec Make", "audience": "Entrepreneurs et débutants qui veulent automatiser leur activité sans programmer.", "tracks": ["fond", "make", "airtable", "miss"]},
        "n8n": {"title": "Automatisation avancée avec n8n", "audience": "Pour construire des systèmes complexes, utiliser les API et intégrer des agents IA.", "tracks": ["fond", "n8n", "airtable", "ia", "miss"]},
        "expert": {"title": "Expert en automatisation et IA", "audience": "Make + n8n + Airtable + API + agents IA + projets clients + professionnalisation.", "tracks": sorted(ALL_TRACKS)},
    }
    for _k, _o in OFFERS.items():
        _o["hours"] = round(sum(l["minutes"] for t in _o["tracks"] for m in content.track_modules(t) for l in m["lessons"]) / 60, 1)
        _o["price"] = env("PRICE_" + _k.upper(), "")
        for _cur in ("EUR", "DZD"):
            _v = env(f"PRICE_{_k.upper()}_{_cur}", "")
            _o[_cur.lower()] = int(_v) if _v.isdigit() else None
        if not _o["price"]:
            _o["price"] = " · ".join(x for x in (f"{_o['eur']} €" if _o["eur"] else "", f"{_o['dzd']:,} DA".replace(",", " ") if _o["dzd"] else "") if x)

    def providers_for(o):
        en = payments.enabled()
        return [p for p, ok in (("stripe", en["stripe"] and o["eur"]), ("chargily", en["chargily"] and o["dzd"])) if ok]

    def demo_ok():
        return env("DEMO_PAYMENTS", "1") != "0" and not any(payments.enabled().values())

    def plan_set(u):
        return {p for p in (u["plan"] or "").split(",") if p}

    def base_url():
        return (env("BASE_URL") or request.url_root).rstrip("/")

    # ------------------------------------------------------------ outils
    def err(msg, code=400, **extra):
        return jsonify({"error": msg, **extra}), code

    def body():
        data = request.get_json(silent=True)
        return data if isinstance(data, dict) else {}

    def current_user():
        uid = session.get("uid")
        if not uid:
            return None
        with engine.begin() as c:
            row = c.execute(select(db.users).where(db.users.c.id == uid)).mappings().first()
            if row is None:
                session.clear()
                return None
            if row["role"] != "admin" and row["email"] in admin_emails:
                c.execute(update(db.users).where(db.users.c.id == uid).values(role="admin"))
                row = dict(row, role="admin")
            if not row["last_seen"] or (now() - row["last_seen"]).total_seconds() > 300:
                c.execute(update(db.users).where(db.users.c.id == uid).values(last_seen=now()))
            return dict(row)

    def auth(role=None):
        u = current_user()
        if not u:
            abort(401)
        if role == "staff" and u["role"] not in ("admin", "manager"):
            abort(403)
        if role == "admin" and u["role"] != "admin":
            abort(403)
        return u

    @app.before_request
    def csrf_guard():
        if request.method in ("POST", "PUT", "PATCH", "DELETE") and request.path.startswith("/api/") and not request.path.startswith("/api/webhook/"):
            if request.headers.get("X-Requested-With") != "automa" or not (request.is_json or request.content_length in (None, 0)):
                return err("Requête refusée.", 403)

    @app.after_request
    def headers(resp):
        resp.headers["X-Content-Type-Options"] = "nosniff"
        resp.headers["Referrer-Policy"] = "same-origin"
        resp.headers["X-Frame-Options"] = "DENY"
        resp.headers["Content-Security-Policy"] = ("default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
                                                   "font-src https://fonts.gstatic.com; img-src 'self' data:; script-src 'self'; frame-ancestors 'none'")
        if request.path.startswith("/api/"):
            resp.headers["Cache-Control"] = "no-store"
        return resp

    @app.errorhandler(401)
    def _401(e):
        return err("Connexion requise.", 401)

    @app.errorhandler(403)
    def _403(e):
        return err("Accès refusé.", 403)

    @app.errorhandler(404)
    def _404(e):
        return err("Introuvable.", 404) if request.path.startswith("/api/") else (send_from_directory(STATIC, "index.html"), 200)

    @app.errorhandler(413)
    def _413(e):
        return err("Message trop volumineux.", 413)

    # limitation simple des tentatives de connexion / inscription
    hits = defaultdict(deque)
    lock = threading.Lock()

    def throttle(key, limit, window):
        t = time.time()
        with lock:
            q = hits[key]
            while q and q[0] < t - window:
                q.popleft()
            if len(q) >= limit:
                return True
            q.append(t)
        return False

    # ------------------------------------------------------------ accès aux contenus
    def has_access(u, module_id):
        owned = plan_set(u)
        if not paid or u["role"] in ("admin", "manager") or owned & {"pro", "expert"} or u["org_id"]:
            return True
        track = content.MODULE_BY_ID[module_id]["track"]
        if any(track in OFFERS[p]["tracks"] for p in owned if p in OFFERS):
            return True
        return module_id in FREE_MODULES

    # ------------------------------------------------------------ progression
    def user_state(c, uid):
        prog = {r["ex_id"]: r for r in c.execute(select(db.progress).where(db.progress.c.user_id == uid)).mappings()}
        done = {r["lesson_id"] for r in c.execute(select(db.lessons_done.c.lesson_id).where(db.lessons_done.c.user_id == uid)).mappings()}
        xp = c.execute(select(func.coalesce(func.sum(db.activity.c.xp), 0)).where(db.activity.c.user_id == uid)).scalar()
        return prog, done, int(xp)

    def module_progress(m, prog, done):
        lessons = [l["id"] for l in m["lessons"]]
        exs = [e["id"] for l in m["lessons"] for e in l["exercises"]]
        d = sum(1 for l in lessons if l in done)
        s = sum(1 for e in exs if prog.get(e, {}).get("solved"))
        total = len(lessons) + len(exs)
        return {"lessons_done": d, "lessons": len(lessons), "solved": s, "exercises": len(exs),
                "pct": round((d + s) * 100 / total) if total else 0}

    def track_progress(track_id, prog, done):
        mods = content.track_modules(track_id)
        mp = {m["id"]: module_progress(m, prog, done) for m in mods}
        d = sum(p["lessons_done"] for p in mp.values())
        ln = sum(p["lessons"] for p in mp.values())
        s = sum(p["solved"] for p in mp.values())
        en = sum(p["exercises"] for p in mp.values())
        out = {"modules": mp, "lessons_done": d, "lessons": ln, "solved": s, "exercises": en,
               "pct": round((d + s) * 100 / (ln + en)) if ln + en else 0, "lessons_ratio": d / ln if ln else 0}
        if track_id == "miss":
            solved_missions = {content.EXERCISE_BY_ID[e]["recipe"] for e in prog if prog[e]["solved"] and e in content.EXERCISE_BY_ID
                               and content.EXERCISE_BY_ID[e]["type"] == "build"}
            out["missions_solved"] = len(solved_missions)
            out["missions_total"] = len(content.RECIPES_IDS)
        return out

    def streak_of(c, uid):
        days = {r[0] for r in c.execute(select(db.activity.c.day).where(db.activity.c.user_id == uid, db.activity.c.n > 0))}
        d = now().date()
        if d.strftime("%Y-%m-%d") not in days:
            d -= timedelta(days=1)
        n = 0
        while d.strftime("%Y-%m-%d") in days:
            n += 1
            d -= timedelta(days=1)
        return n

    def add_xp(c, uid, xp, exercises=0):
        day = today()
        row = c.execute(select(db.activity).where(db.activity.c.user_id == uid, db.activity.c.day == day)).first()
        if row:
            c.execute(update(db.activity).where(db.activity.c.user_id == uid, db.activity.c.day == day)
                      .values(xp=db.activity.c.xp + xp, n=db.activity.c.n + exercises))
        else:
            c.execute(insert(db.activity).values(user_id=uid, day=day, xp=xp, n=exercises))

    def new_code():
        alphabet = string.ascii_uppercase + string.digits
        return "AL-" + "".join(secrets.choice(alphabet) for _ in range(10))

    def issue_certificate(c, u, track, score):
        if c.execute(select(db.certificates.c.code).where(db.certificates.c.user_id == u["id"], db.certificates.c.track == track)).first():
            c.execute(update(db.certificates).where(db.certificates.c.user_id == u["id"], db.certificates.c.track == track,
                                                    db.certificates.c.score < score).values(score=score))
            return None
        code = new_code()
        c.execute(insert(db.certificates).values(code=code, user_id=u["id"], track=track, holder=u["name"], score=score, issued_at=now()))
        add_xp(c, u["id"], XP_CERT)
        return code

    def maybe_master_certificate(c, u):
        have = {r[0] for r in c.execute(select(db.certificates.c.track).where(db.certificates.c.user_id == u["id"]))}
        final_ok = c.execute(select(db.projects.c.id).where(db.projects.c.user_id == u["id"], db.projects.c.mission == "final",
                                                           db.projects.c.status == "validated")).first()
        if ALL_TRACKS <= have and final_ok and "all" not in have:
            return issue_certificate(c, u, "all", 100)
        return None

    def check_missions_certificate(c, u, prog):
        req = content.TRACK_BY_ID["miss"]["missions_required"]
        solved = {content.EXERCISE_BY_ID[e]["recipe"] for e, r in prog.items() if r["solved"] and e in content.EXERCISE_BY_ID
                  and content.EXERCISE_BY_ID[e]["type"] == "build"}
        if len(solved) >= req:
            return issue_certificate(c, u, "miss", round(len(solved) * 100 / len(content.RECIPES_IDS)))
        return None

    def award_badges(c, u):
        uid = u["id"]
        prog, done, xp = user_state(c, uid)
        have = {r[0] for r in c.execute(select(db.badges.c.badge).where(db.badges.c.user_id == uid))}
        solved = [e for e, r in prog.items() if r["solved"] and e in content.EXERCISE_BY_ID]
        builds = [e for e in solved if content.EXERCISE_BY_ID[e]["type"] == "build"]
        certs = {r[0] for r in c.execute(select(db.certificates.c.track).where(db.certificates.c.user_id == uid))}
        best_exam = c.execute(select(func.max(db.exam_attempts.c.score)).where(db.exam_attempts.c.user_id == uid)).scalar() or 0
        st = streak_of(c, uid)
        cond = {
            "first_step": len(solved) >= 1, "builder_5": len(builds) >= 5, "builder_all": len(builds) >= len(content.RECIPES) * 2,
            "streak_3": st >= 3, "streak_7": st >= 7,
            "no_hint_10": sum(1 for e in solved if prog[e]["hints"] == 0) >= 10,
            "xp_500": xp >= 500, "xp_2000": xp >= 2000, "lessons_10": len(done) >= 10,
            "exam_ace": best_exam >= 95, "both_tools": {"n8n", "make"} <= certs, "certified": bool(certs),
        }
        new = [b for b, ok in cond.items() if ok and b not in have]
        for b in new:
            c.execute(insert(db.badges).values(user_id=uid, badge=b, ts=now()))
        return [{"id": b, "icon": BADGES[b][0], "title": BADGES[b][1], "desc": BADGES[b][2]} for b in new]

    def public_user(u, c=None):
        return {"id": u["id"], "email": u["email"], "name": u["name"], "role": u["role"], "plan": u["plan"], "org_id": u["org_id"]}

    # ============================================================ pages & config
    @app.get("/healthz")
    def healthz():
        return "ok"

    @app.get("/")
    def index():
        return send_from_directory(STATIC, "index.html")

    @app.get("/<path:path>")
    def static_files(path):
        if path.startswith("api/"):
            abort(404)
        full = os.path.join(STATIC, path)
        if os.path.isfile(full):
            return send_from_directory(STATIC, path, max_age=0 if app.debug else 3600)
        return send_from_directory(STATIC, "index.html")

    @app.get("/api/config")
    def config():
        return jsonify({"brand": brand, "coach": coach_on, "paid": paid,
                        "offers": [{"id": k, **v, "providers": providers_for(v)} for k, v in OFFERS.items()], "demo_upgrade": demo_ok(),
                        "payment_test": (env("STRIPE_SECRET_KEY", "").startswith("sk_test") or env("CHARGILY_MODE", "test") != "live"), "rubric": SKILLS_RUBRIC,
                        "missions": {"total": len(content.RECIPES), "required": content.TRACK_BY_ID["miss"]["missions_required"]}, "open_registration": open_reg,
                        "exam": {"pass": content.EXAM_PASS, "minutes": content.EXAM_MINUTES},
                        "levels": [{"from": t, "title": n} for t, n in LEVELS],
                        "badges": {k: {"icon": v[0], "title": v[1], "desc": v[2]} for k, v in BADGES.items()},
                        "platforms": {"n8n": {"color": "#ea4b71", "unit": "nœud", "item": "item"},
                                      "make": {"color": "#7c3aed", "unit": "module", "item": "bundle"}}})

    @app.get("/api/catalog")
    def api_catalog():
        return jsonify({"tracks": content.outline(), "nodes": catalog.public_catalog(),
                        "free_modules": sorted(FREE_MODULES) if paid else None})

    @app.get("/api/glossary")
    def glossary():
        from content import glossary as g
        return jsonify({"terms": [{"term": t, "def": d} for t, d in sorted(g.GLOSSARY, key=lambda x: x[0].lower())], "compare": g.COMPARE})

    @app.get("/api/recipes")
    def recipes():
        return jsonify([content.recipe_public(r) for r in content.RECIPES])

    @app.get("/api/recipes/<rid>/n8n.json")
    def recipe_export(rid):
        r = next((x for x in content.RECIPES if x["id"] == rid), None)
        if not r:
            abort(404)
        data = json.dumps(n8n_export.build_workflow(r), ensure_ascii=False, indent=2)
        return Response(data, mimetype="application/json", headers={"Content-Disposition": f"attachment; filename={rid}.n8n.json"})

    # ============================================================ comptes
    @app.post("/api/register")
    def register():
        if throttle("reg:" + (request.remote_addr or ""), 10, 3600):
            return err("Trop d'inscriptions, réessayez plus tard.", 429)
        d = body()
        email = str(d.get("email", "")).strip().lower()
        pw = str(d.get("password", ""))
        name = re.sub(r"\s+", " ", str(d.get("name", "")).strip())[:60]
        code = str(d.get("org_code", "")).strip()
        if not EMAIL_RE.match(email):
            return err("Adresse e-mail invalide.")
        if len(pw) < 8:
            return err("Mot de passe : 8 caractères minimum.")
        if len(name) < 2:
            return err("Indiquez votre prénom et nom (affichés sur votre certificat).")
        with engine.begin() as c:
            org_id = None
            if code:
                org = c.execute(select(db.orgs).where(func.lower(db.orgs.c.code) == code.lower())).mappings().first()
                if not org:
                    return err("Code d'organisation inconnu.")
                if org["seats"]:
                    used = c.execute(select(func.count()).select_from(db.users).where(db.users.c.org_id == org["id"])).scalar()
                    if used >= org["seats"]:
                        return err("Cette organisation n'a plus de places disponibles. Contactez votre responsable de formation.")
                org_id = org["id"]
            elif not open_reg and email not in admin_emails:
                return err("L'inscription se fait avec un code d'organisation fourni par votre responsable.")
            if c.execute(select(db.users.c.id).where(db.users.c.email == email)).first():
                return err("Un compte existe déjà avec cet e-mail.")
            first = c.execute(select(func.count()).select_from(db.users)).scalar() == 0
            role = "admin" if (email in admin_emails or (first and not admin_emails)) else "learner"
            uid = c.execute(insert(db.users).values(email=email, name=name, pw_hash=generate_password_hash(pw), role=role, org_id=org_id,
                                                    plan="free", created_at=now(), last_seen=now())).inserted_primary_key[0]
        session.clear()
        session.permanent = True
        session["uid"] = uid
        return jsonify({"user": public_user(current_user())})

    @app.post("/api/login")
    def login():
        d = body()
        email = str(d.get("email", "")).strip().lower()
        if throttle(f"login:{request.remote_addr}:{email}", 8, 600):
            return err("Trop de tentatives. Patientez quelques minutes.", 429)
        with engine.begin() as c:
            row = c.execute(select(db.users).where(db.users.c.email == email)).mappings().first()
        if not row or not check_password_hash(row["pw_hash"], str(d.get("password", ""))):
            return err("E-mail ou mot de passe incorrect.", 401)
        session.clear()
        session.permanent = True
        session["uid"] = row["id"]
        return jsonify({"user": public_user(current_user())})

    @app.post("/api/logout")
    def logout():
        session.clear()
        return jsonify({"ok": True})

    @app.post("/api/forgot")
    def forgot():
        email = str(body().get("email", "")).strip().lower()
        if EMAIL_RE.match(email) and not throttle("forgot:" + (request.remote_addr or ""), 5, 3600):
            with engine.begin() as c:
                c.execute(insert(db.pw_requests).values(email=email, created_at=now()))
        return jsonify({"ok": True, "message": "Si ce compte existe, votre responsable de formation vous communiquera un mot de passe temporaire."})

    @app.get("/api/me")
    def me():
        u = current_user()
        if not u:
            return jsonify({"user": None})
        with engine.begin() as c:
            prog, done, xp = user_state(c, u["id"])
            streak = streak_of(c, u["id"])
            badges = [r[0] for r in c.execute(select(db.badges.c.badge).where(db.badges.c.user_id == u["id"]))]
            org = c.execute(select(db.orgs.c.name).where(db.orgs.c.id == u["org_id"])).scalar() if u["org_id"] else None
        return jsonify({"user": public_user(u), "xp": level_info(xp), "streak": streak, "badges": badges, "org": org})

    @app.put("/api/me")
    def me_update():
        u = auth()
        d = body()
        name = re.sub(r"\s+", " ", str(d.get("name", "")).strip())[:60]
        if len(name) < 2:
            return err("Nom trop court.")
        with engine.begin() as c:
            c.execute(update(db.users).where(db.users.c.id == u["id"]).values(name=name))
        return jsonify({"ok": True})

    @app.post("/api/me/password")
    def me_password():
        u = auth()
        d = body()
        if not check_password_hash(u["pw_hash"], str(d.get("current", ""))):
            return err("Mot de passe actuel incorrect.")
        new = str(d.get("new", ""))
        if len(new) < 8:
            return err("Nouveau mot de passe : 8 caractères minimum.")
        with engine.begin() as c:
            c.execute(update(db.users).where(db.users.c.id == u["id"]).values(pw_hash=generate_password_hash(new)))
        return jsonify({"ok": True})

    @app.get("/api/me/export")
    def me_export():
        u = auth()
        with engine.begin() as c:
            tables = {"progress": db.progress, "lessons_done": db.lessons_done, "activity": db.activity, "badges": db.badges,
                      "certificates": db.certificates, "notes": db.notes}
            out = {"account": {k: str(u[k]) for k in ("email", "name", "role", "plan", "created_at")}}
            for name, t in tables.items():
                out[name] = [{k: str(v) for k, v in r.items()} for r in c.execute(select(t).where(t.c.user_id == u["id"])).mappings()]
        return Response(json.dumps(out, ensure_ascii=False, indent=2), mimetype="application/json",
                        headers={"Content-Disposition": "attachment; filename=mes-donnees.json"})

    @app.delete("/api/me")
    def me_delete():
        u = auth()
        if not check_password_hash(u["pw_hash"], str(body().get("password", ""))):
            return err("Mot de passe incorrect.")
        with engine.begin() as c:
            for t in (db.progress, db.lessons_done, db.activity, db.badges, db.notes, db.coach_usage, db.exam_attempts, db.certificates):
                c.execute(delete(t).where(t.c.user_id == u["id"]))
            c.execute(delete(db.users).where(db.users.c.id == u["id"]))
        session.clear()
        return jsonify({"ok": True})

    @app.post("/api/upgrade")
    def upgrade():
        """Mode démonstration : passe le compte en « pro ». Remplacer par un vrai paiement (Stripe, Chargily…) avant la vente."""
        u = auth()
        if not demo_ok():
            return err("Le paiement en ligne est requis pour activer une offre.", 403)
        plan = str(body().get("plan") or "expert")
        if plan not in OFFERS:
            return err("Offre inconnue.")
        with engine.begin() as c:
            c.execute(update(db.users).where(db.users.c.id == u["id"]).values(plan=plan))
        return jsonify({"ok": True, "demo": True, "plan": plan})

    # ============================================================ apprentissage
    @app.get("/api/progress")
    def api_progress():
        u = auth()
        with engine.begin() as c:
            prog, done, xp = user_state(c, u["id"])
            tracks = {t["id"]: track_progress(t["id"], prog, done) for t in content.TRACKS}
            certs = [dict(r) for r in c.execute(select(db.certificates).where(db.certificates.c.user_id == u["id"])).mappings()]
            streak = streak_of(c, u["id"])
            badges = [r[0] for r in c.execute(select(db.badges.c.badge).where(db.badges.c.user_id == u["id"]))]
            week = []
            act = {r["day"]: r["xp"] for r in c.execute(select(db.activity).where(db.activity.c.user_id == u["id"])).mappings()}
            for i in range(13, -1, -1):
                d = (now() - timedelta(days=i)).strftime("%Y-%m-%d")
                week.append({"day": d, "xp": act.get(d, 0)})
            review = c.execute(select(func.count()).select_from(db.progress).where(db.progress.c.user_id == u["id"], db.progress.c.needs_review == True)).scalar()  # noqa: E712
            # prochaine leçon recommandée
            nxt = None
            for t in content.TRACKS:
                for m in content.track_modules(t["id"]):
                    for l in m["lessons"]:
                        if l["id"] not in done and has_access(u, m["id"]):
                            nxt = {"lesson": l["id"], "title": l["title"], "module": m["title"], "track": t["id"]}
                            break
                    if nxt:
                        break
                if nxt:
                    break
        for cert in certs:
            cert["issued_at"] = cert["issued_at"].isoformat()
        return jsonify({"xp": level_info(xp), "streak": streak, "tracks": tracks, "certificates": certs, "badges": badges,
                        "activity": week, "review_count": review, "next": nxt,
                        "done_lessons": sorted(done), "solved": [e for e, r in prog.items() if r["solved"]]})

    @app.get("/api/lessons/<lid>")
    def api_lesson(lid):
        u = auth()
        if lid not in content.LESSON_BY_ID:
            abort(404)
        m, l = content.LESSON_BY_ID[lid]
        if not has_access(u, m["id"]):
            return err("Ce module fait partie de l'offre complète.", 402, module=m["id"])
        out = content.public_lesson(m, l)
        siblings = [x["id"] for mm in content.MODULES for x in mm["lessons"]]
        i = siblings.index(lid)
        out["prev"] = siblings[i - 1] if i else None
        out["next"] = siblings[i + 1] if i + 1 < len(siblings) else None
        with engine.begin() as c:
            prog, done, _ = user_state(c, u["id"])
            note = c.execute(select(db.notes.c.text).where(db.notes.c.user_id == u["id"], db.notes.c.lesson_id == lid)).scalar()
        out["done"] = lid in done
        out["note"] = note or ""
        for ex in out["exercises"]:
            p = prog.get(ex["id"])
            ex["state"] = {"solved": bool(p and p["solved"]), "attempts": p["attempts"] if p else 0}
        return jsonify(out)

    @app.post("/api/lessons/<lid>/done")
    def lesson_done(lid):
        u = auth()
        if lid not in content.LESSON_BY_ID:
            abort(404)
        with engine.begin() as c:
            gained = 0
            if not c.execute(select(db.lessons_done.c.lesson_id).where(db.lessons_done.c.user_id == u["id"], db.lessons_done.c.lesson_id == lid)).first():
                c.execute(insert(db.lessons_done).values(user_id=u["id"], lesson_id=lid, ts=now()))
                add_xp(c, u["id"], XP_LESSON)
                gained = XP_LESSON
            new = award_badges(c, u)
            _, _, xp = user_state(c, u["id"])
        return jsonify({"xp_gained": gained, "xp": level_info(xp), "new_badges": new})

    @app.put("/api/lessons/<lid>/note")
    def lesson_note(lid):
        u = auth()
        if lid not in content.LESSON_BY_ID:
            abort(404)
        text = str(body().get("text", ""))[:4000]
        with engine.begin() as c:
            if c.execute(select(db.notes.c.lesson_id).where(db.notes.c.user_id == u["id"], db.notes.c.lesson_id == lid)).first():
                c.execute(update(db.notes).where(db.notes.c.user_id == u["id"], db.notes.c.lesson_id == lid).values(text=text, updated_at=now()))
            else:
                c.execute(insert(db.notes).values(user_id=u["id"], lesson_id=lid, text=text, updated_at=now()))
        return jsonify({"ok": True})

    def get_exercise(u, eid):
        """(exercice, None) ou (None, réponse d'erreur)."""
        ex = content.EXERCISE_BY_ID.get(eid)
        if not ex:
            return None, err("Exercice introuvable.", 404)
        if not has_access(u, content.EXERCISE_CTX[eid][1]):
            return None, err("Ce module fait partie de l'offre complète.", 402)
        return ex, None

    @app.post("/api/exercises/<eid>/submit")
    def submit(eid):
        u = auth()
        ex, bad = get_exercise(u, eid)
        if bad:
            return bad
        answer = body().get("answer")
        with engine.begin() as c:
            row = c.execute(select(db.progress).where(db.progress.c.user_id == u["id"], db.progress.c.ex_id == eid)).mappings().first()
            attempts = (row["attempts"] if row else 0) + 1
            res = grading.grade(ex, answer, reveal=attempts >= 3)
            solved_before = bool(row and row["solved"])
            gained = 0
            if res["correct"] and not solved_before:
                base = XP_BY_TYPE[ex["type"]]
                hints = row["hints"] if row else 0
                factor = (0.5 if hints else 1.0) * (1.0 if attempts == 1 else 0.7 if attempts <= 3 else 0.5)
                gained = max(1, round(base * factor))
            vals = {"solved": solved_before or res["correct"], "attempts": attempts, "best": max(res["score"], row["best"] if row else 0),
                    "xp": (row["xp"] if row else 0) + gained, "last_ts": int(time.time()), "needs_review": not res["correct"]}
            if row:
                c.execute(update(db.progress).where(db.progress.c.user_id == u["id"], db.progress.c.ex_id == eid).values(**vals))
            else:
                c.execute(insert(db.progress).values(user_id=u["id"], ex_id=eid, hints=0, **vals))
            add_xp(c, u["id"], gained, 1)
            prog, done, xp = user_state(c, u["id"])
            new = award_badges(c, u)
            cert = None
            if ex["type"] == "build" and res["correct"]:
                code = check_missions_certificate(c, u, prog)
                if code:
                    cert = {"code": code, "track": "miss"}
                    maybe_master_certificate(c, u)
                    new += award_badges(c, u)
            _, _, xp = user_state(c, u["id"])
        show_explain = res["correct"] or attempts >= 2
        out = {"correct": res["correct"], "score": res["score"], "attempts": attempts, "xp_gained": gained, "xp": level_info(xp),
               "new_badges": new, "certificate": cert, "explain": ex["explain"] if show_explain else None,
               "solution": grading.solution_text(ex) if (res["correct"] or attempts >= 3) else None}
        for k in ("feedback", "missing", "run_log", "step_ok", "fix_ok"):
            if k in res:
                out[k] = res[k]
        if "solution" in res and not res["correct"]:
            out["solution_steps"] = res["solution"]
        return jsonify(out)

    @app.get("/api/exercises/<eid>/hint")
    def hint(eid):
        u = auth()
        ex, bad = get_exercise(u, eid)
        if bad:
            return bad
        if not ex.get("hint"):
            return jsonify({"hint": "Relisez la leçon : la réponse s'y trouve.", "cost": 0})
        with engine.begin() as c:
            row = c.execute(select(db.progress).where(db.progress.c.user_id == u["id"], db.progress.c.ex_id == eid)).mappings().first()
            if row:
                c.execute(update(db.progress).where(db.progress.c.user_id == u["id"], db.progress.c.ex_id == eid).values(hints=row["hints"] + 1))
            else:
                c.execute(insert(db.progress).values(user_id=u["id"], ex_id=eid, solved=False, attempts=0, best=0, hints=1, xp=0, last_ts=int(time.time()), needs_review=False))
        return jsonify({"hint": ex["hint"], "cost": "XP réduits de moitié pour cet exercice"})

    @app.get("/api/review")
    def review():
        u = auth()
        with engine.begin() as c:
            ids = [r[0] for r in c.execute(select(db.progress.c.ex_id).where(db.progress.c.user_id == u["id"], db.progress.c.needs_review == True)  # noqa: E712
                                           .order_by(db.progress.c.last_ts).limit(10))]
        return jsonify({"exercises": [content.public_exercise(content.EXERCISE_BY_ID[i]) for i in ids if i in content.EXERCISE_BY_ID]})

    # ============================================================ examens & certificats
    @app.post("/api/exams/<track>/start")
    def exam_start(track):
        u = auth()
        t = content.TRACK_BY_ID.get(track)
        if not t or not t["exam"]:
            abort(404)
        mod_ids = [m["id"] for m in content.track_modules(track)]
        if not all(has_access(u, m) for m in mod_ids):
            return err("L'examen fait partie de l'offre complète.", 402)
        pool = content.exam_pool(track)
        n = content.exam_size(track)
        ids = random.sample(pool, n)
        with engine.begin() as c:
            aid = c.execute(insert(db.exam_attempts).values(user_id=u["id"], track=track, ex_ids=json.dumps(ids), started_at=now())).inserted_primary_key[0]
        return jsonify({"attempt": aid, "minutes": content.EXAM_MINUTES, "pass": content.EXAM_PASS, "track": track,
                        "exercises": [content.public_exercise(content.EXERCISE_BY_ID[i]) for i in ids]})

    @app.post("/api/exams/<int:aid>/submit")
    def exam_submit(aid):
        u = auth()
        answers = body().get("answers") or {}
        with engine.begin() as c:
            a = c.execute(select(db.exam_attempts).where(db.exam_attempts.c.id == aid, db.exam_attempts.c.user_id == u["id"])).mappings().first()
            if not a:
                abort(404)
            if a["submitted_at"]:
                return err("Cet examen a déjà été remis.")
            if (now() - a["started_at"]).total_seconds() > (content.EXAM_MINUTES + 2) * 60:
                c.execute(update(db.exam_attempts).where(db.exam_attempts.c.id == aid).values(submitted_at=now(), score=0, passed=False))
                return err("Temps écoulé : l'examen est clos. Vous pouvez en commencer un nouveau.", 410)
            ids = json.loads(a["ex_ids"])
            total, detail = 0.0, []
            for eid in ids:
                ex = content.EXERCISE_BY_ID[eid]
                r = grading.grade(ex, answers.get(eid))
                total += 1.0 if r["correct"] else 0.0
                detail.append({"id": eid, "correct": r["correct"], "prompt": ex.get("prompt", ""), "explain": ex["explain"],
                               "solution": None if r["correct"] else grading.solution_text(ex)})
            score = round(total * 100 / len(ids))
            passed = score >= content.EXAM_PASS
            c.execute(update(db.exam_attempts).where(db.exam_attempts.c.id == aid).values(submitted_at=now(), score=score, passed=passed))
            prog, done, _ = user_state(c, u["id"])
            tp = track_progress(a["track"], prog, done)
            cert, reason = None, None
            if passed:
                add_xp(c, u["id"], XP_EXAM)
                if tp["lessons_ratio"] >= content.PASS_LESSONS_RATIO:
                    cert = issue_certificate(c, u, a["track"], score)
                    if cert is None:
                        cert = c.execute(select(db.certificates.c.code).where(db.certificates.c.user_id == u["id"], db.certificates.c.track == a["track"])).scalar()
                    maybe_master_certificate(c, u)
                else:
                    need = math.ceil(content.PASS_LESSONS_RATIO * tp["lessons"])
                    reason = f"Examen réussi ! Pour recevoir le certificat, lisez au moins {need} leçons du parcours ({tp['lessons_done']} lues)."
            new = award_badges(c, u)
            _, _, xp = user_state(c, u["id"])
        return jsonify({"score": score, "passed": passed, "pass": content.EXAM_PASS, "certificate": cert, "reason": reason,
                        "detail": detail, "new_badges": new, "xp": level_info(xp)})

    @app.get("/api/certificates")
    def my_certs():
        u = auth()
        with engine.begin() as c:
            rows = c.execute(select(db.certificates).where(db.certificates.c.user_id == u["id"])).mappings().all()
        return jsonify([{"code": r["code"], "track": r["track"], "score": r["score"], "issued_at": r["issued_at"].isoformat()} for r in rows])

    @app.get("/api/verify/<code>")
    def verify(code):
        if not re.fullmatch(r"AL-[A-Z0-9]{10}", code.upper()):
            return jsonify({"valid": False})
        with engine.begin() as c:
            r = c.execute(select(db.certificates).where(db.certificates.c.code == code.upper())).mappings().first()
        if not r:
            return jsonify({"valid": False})
        title = "Expert·e en automatisation et IA" if r["track"] == "all" else content.TRACK_BY_ID[r["track"]]["title"]
        return jsonify({"valid": True, "code": r["code"], "holder": r["holder"], "track": r["track"], "title": title, "score": r["score"],
                        "kind": "Attestation interne de réussite — ne constitue pas une certification professionnelle reconnue par l'État",
                        "issued_at": r["issued_at"].strftime("%d/%m/%Y"), "issuer": brand["issuer"]})

    @app.get("/api/leaderboard")
    def leaderboard():
        u = auth()
        with engine.begin() as c:
            q = (select(db.users.c.id, db.users.c.name, func.coalesce(func.sum(db.activity.c.xp), 0).label("xp"))
                 .select_from(db.users.outerjoin(db.activity, db.activity.c.user_id == db.users.c.id))
                 .group_by(db.users.c.id, db.users.c.name).order_by(func.coalesce(func.sum(db.activity.c.xp), 0).desc()).limit(20))
            if u["org_id"]:
                q = q.where(db.users.c.org_id == u["org_id"])
            rows = c.execute(q).all()
        return jsonify({"scope": "organisation" if u["org_id"] else "global",
                        "rows": [{"name": r.name, "xp": int(r.xp), "level": level_info(int(r.xp))["title"], "me": r.id == u["id"]} for r in rows if r.xp > 0 or r.id == u["id"]]})

    # ============================================================ coach IA
    @app.post("/api/coach")
    def coach():
        u = auth()
        if not coach_on:
            return err("Le coach IA n'est pas activé sur cette plateforme.", 503)
        d = body()
        q = str(d.get("question", "")).strip()[:600]
        if len(q) < 4:
            return err("Posez une question un peu plus précise.")
        day = today()
        with engine.begin() as c:
            used = c.execute(select(db.coach_usage.c.n).where(db.coach_usage.c.user_id == u["id"], db.coach_usage.c.day == day)).scalar() or 0
            if used >= coach_limit and u["role"] != "admin":
                return err(f"Limite de {coach_limit} questions par jour atteinte. Revenez demain !", 429)
        ctx = ""
        lid = d.get("lesson_id")
        if lid in content.LESSON_BY_ID:
            ctx = content.LESSON_BY_ID[lid][1]["body"][:3500]
        ex_prompt = ""
        eid = d.get("exercise_id")
        if eid in content.EXERCISE_BY_ID:
            ex_prompt = content.EXERCISE_BY_ID[eid].get("prompt", "")[:600]
        system = ("Tu es le coach pédagogique d'une plateforme de formation à l'automatisation des tâches administratives avec n8n et Make. "
                  "Réponds en français, de façon claire, bienveillante, en 150 mots maximum, avec un exemple concret quand c'est utile. "
                  "Si la question porte sur un exercice, NE DONNE PAS la réponse complète : guide l'apprenant par des indications et des questions. "
                  "Reste dans le domaine n8n / Make / automatisation / API / données ; décline poliment le reste. "
                  "Ne prétends jamais connaître des détails d'interface dont tu n'es pas sûr : invite à vérifier dans la documentation officielle.")
        user_msg = (f"Leçon en cours :\n{ctx}\n\n" if ctx else "") + (f"Exercice : {ex_prompt}\n\n" if ex_prompt else "") + f"Question de l'apprenant : {q}"
        try:
            import anthropic
            client = anthropic.Anthropic(api_key=env("ANTHROPIC_API_KEY"))
            resp = client.messages.create(model=env("COACH_MODEL", "claude-haiku-5-5"), max_tokens=500, system=system,
                                          messages=[{"role": "user", "content": user_msg}])
            text = "".join(b.text for b in resp.content if getattr(b, "type", "") == "text").strip()
        except Exception as e:  # clé invalide, réseau, quota…
            print("[automa] coach:", repr(e)[:200])
            return err("Le coach est momentanément indisponible. Réessayez dans un instant.", 502)
        with engine.begin() as c:
            if c.execute(select(db.coach_usage.c.n).where(db.coach_usage.c.user_id == u["id"], db.coach_usage.c.day == day)).first():
                c.execute(update(db.coach_usage).where(db.coach_usage.c.user_id == u["id"], db.coach_usage.c.day == day).values(n=db.coach_usage.c.n + 1))
            else:
                c.execute(insert(db.coach_usage).values(user_id=u["id"], day=day, n=1))
        return jsonify({"answer": text, "left": max(0, coach_limit - used - 1)})

    @app.post("/api/contact")
    def contact():
        if throttle("contact:" + (request.remote_addr or ""), 5, 3600):
            return err("Trop de messages, réessayez plus tard.", 429)
        d = body()
        name, email, text = str(d.get("name", "")).strip()[:80], str(d.get("email", "")).strip()[:254], str(d.get("body", "")).strip()[:3000]
        if len(name) < 2 or not EMAIL_RE.match(email) or len(text) < 5:
            return err("Renseignez votre nom, un e-mail valide et un message.")
        with engine.begin() as c:
            c.execute(insert(db.messages).values(name=name, email=email, body=text, created_at=now()))
        return jsonify({"ok": True})

    # ============================================================ back-office (admin / manager d'organisation)
    def scope_filter(u):
        return db.users.c.org_id == u["org_id"] if u["role"] == "manager" else True

    def completion_for(prog, done):
        ln = sum(len(m["lessons"]) for m in content.MODULES)
        en = len(content.EXERCISE_BY_ID)
        s = sum(1 for e, r in prog.items() if r["solved"] and e in content.EXERCISE_BY_ID)
        return round((len(done) + s) * 100 / (ln + en))

    @app.get("/api/admin/stats")
    def admin_stats():
        u = auth("staff")
        with engine.begin() as c:
            users_rows = c.execute(select(db.users).where(scope_filter(u))).mappings().all()
            ids = [r["id"] for r in users_rows]
            week_ago = now() - timedelta(days=7)
            active = sum(1 for r in users_rows if r["last_seen"] and r["last_seen"] >= week_ago)
            certs = c.execute(select(db.certificates.c.track, func.count()).where(db.certificates.c.user_id.in_(ids)).group_by(db.certificates.c.track)).all() if ids else []
            exams = c.execute(select(db.exam_attempts.c.passed, func.count()).where(db.exam_attempts.c.user_id.in_(ids), db.exam_attempts.c.submitted_at.isnot(None))
                              .group_by(db.exam_attempts.c.passed)).all() if ids else []
            pr = c.execute(select(db.progress).where(db.progress.c.user_id.in_(ids))).mappings().all() if ids else []
            dn = c.execute(select(db.lessons_done).where(db.lessons_done.c.user_id.in_(ids))).mappings().all() if ids else []
            signups = defaultdict(int)
            for r in users_rows:
                signups[r["created_at"].strftime("%Y-%m-%d")] += 1
            stats = defaultdict(lambda: {"attempts": 0, "solved": 0, "learners": 0})
            for r in pr:
                s = stats[r["ex_id"]]
                s["attempts"] += r["attempts"]
                s["solved"] += 1 if r["solved"] else 0
                s["learners"] += 1 if r["attempts"] else 0
            hard = sorted(({"id": e, "title": (content.EXERCISE_BY_ID[e].get("title") or content.EXERCISE_BY_ID[e]["prompt"])[:90], "rate": round(s["solved"] * 100 / s["learners"]),
                            "learners": s["learners"], "attempts": s["attempts"]}
                           for e, s in stats.items() if e in content.EXERCISE_BY_ID and s["learners"] >= 3), key=lambda x: (x["rate"], -x["attempts"]))[:8]
            by_user_prog, by_user_done = defaultdict(dict), defaultdict(set)
            for r in pr:
                by_user_prog[r["user_id"]][r["ex_id"]] = r
            for r in dn:
                by_user_done[r["user_id"]].add(r["lesson_id"])
            comp = [completion_for(by_user_prog[i], by_user_done[i]) for i in ids]
            lesson_counts = defaultdict(int)
            for r in dn:
                lesson_counts[r["lesson_id"]] += 1
            tracks = {t["id"]: round(sum(track_progress(t["id"], by_user_prog[i], by_user_done[i])["pct"] for i in ids) / len(ids)) if ids else 0 for t in content.TRACKS}
            xp_total = c.execute(select(func.coalesce(func.sum(db.activity.c.xp), 0)).where(db.activity.c.user_id.in_(ids))).scalar() if ids else 0
            msgs = c.execute(select(func.count()).select_from(db.messages)).scalar() if u["role"] == "admin" else 0
            pwr = c.execute(select(func.count()).select_from(db.pw_requests)).scalar() if u["role"] == "admin" else 0
            pending_projects = c.execute(select(func.count()).select_from(db.projects).where(db.projects.c.user_id.in_(ids), db.projects.c.status == "submitted")).scalar() if ids else 0
        days = [(now() - timedelta(days=i)).strftime("%Y-%m-%d") for i in range(13, -1, -1)]
        return jsonify({"users": len(users_rows), "active_7d": active, "avg_completion": round(sum(comp) / len(comp)) if comp else 0,
                        "certificates": {t: n for t, n in certs}, "exam_pass": next((n for p, n in exams if p), 0), "exam_fail": next((n for p, n in exams if not p), 0),
                        "signups": [{"day": d, "n": signups.get(d, 0)} for d in days], "hardest": hard, "tracks": tracks,
                        "xp_total": int(xp_total), "messages": msgs, "pw_requests": pwr, "role": u["role"], "projects_pending": pending_projects})

    @app.get("/api/admin/users")
    def admin_users():
        u = auth("staff")
        q = request.args.get("q", "").strip().lower()
        with engine.begin() as c:
            rows = c.execute(select(db.users).where(scope_filter(u)).order_by(db.users.c.created_at.desc())).mappings().all()
            orgs = {r["id"]: r["name"] for r in c.execute(select(db.orgs)).mappings()}
            pr, dn, xp = defaultdict(dict), defaultdict(set), {}
            for r in c.execute(select(db.progress)).mappings():
                pr[r["user_id"]][r["ex_id"]] = r
            for r in c.execute(select(db.lessons_done)).mappings():
                dn[r["user_id"]].add(r["lesson_id"])
            for r in c.execute(select(db.activity.c.user_id, func.sum(db.activity.c.xp)).group_by(db.activity.c.user_id)):
                xp[r[0]] = int(r[1])
            certs = defaultdict(list)
            for r in c.execute(select(db.certificates.c.user_id, db.certificates.c.track)):
                certs[r[0]].append(r[1])
        out = []
        for r in rows:
            if q and q not in r["email"] and q not in r["name"].lower():
                continue
            out.append({"id": r["id"], "name": r["name"], "email": r["email"], "role": r["role"], "plan": r["plan"], "org": orgs.get(r["org_id"]), "org_id": r["org_id"],
                        "completion": completion_for(pr[r["id"]], dn[r["id"]]), "xp": xp.get(r["id"], 0), "certs": certs.get(r["id"], []),
                        "last_seen": r["last_seen"].strftime("%d/%m/%Y") if r["last_seen"] else "—", "created": r["created_at"].strftime("%d/%m/%Y")})
        return jsonify(out)

    @app.get("/api/admin/users/<int:uid>")
    def admin_user(uid):
        u = auth("staff")
        with engine.begin() as c:
            r = c.execute(select(db.users).where(db.users.c.id == uid, scope_filter(u))).mappings().first()
            if not r:
                abort(404)
            prog, done, xp = user_state(c, uid)
            certs = c.execute(select(db.certificates).where(db.certificates.c.user_id == uid)).mappings().all()
            exams = c.execute(select(db.exam_attempts).where(db.exam_attempts.c.user_id == uid, db.exam_attempts.c.submitted_at.isnot(None))
                              .order_by(db.exam_attempts.c.submitted_at.desc()).limit(10)).mappings().all()
        return jsonify({"user": {"id": r["id"], "name": r["name"], "email": r["email"], "role": r["role"], "plan": r["plan"], "org_id": r["org_id"]},
                        "xp": level_info(xp), "tracks": {t["id"]: track_progress(t["id"], prog, done) for t in content.TRACKS},
                        "certificates": [{"code": x["code"], "track": x["track"], "score": x["score"], "issued_at": x["issued_at"].strftime("%d/%m/%Y")} for x in certs],
                        "exams": [{"track": x["track"], "score": x["score"], "passed": x["passed"], "date": x["submitted_at"].strftime("%d/%m/%Y")} for x in exams]})

    @app.patch("/api/admin/users/<int:uid>")
    def admin_user_update(uid):
        u = auth("admin")
        d = body()
        vals, temp = {}, None
        if d.get("role") in ("learner", "manager", "admin"):
            if uid == u["id"] and d["role"] != "admin":
                return err("Vous ne pouvez pas retirer vos propres droits d'administrateur.")
            vals["role"] = d["role"]
        if d.get("plan") in ("free", "pro", "make", "n8n", "expert", "make,n8n"):
            vals["plan"] = d["plan"]
        if "org_id" in d:
            vals["org_id"] = d["org_id"] or None
        if d.get("reset_password"):
            temp = secrets.token_urlsafe(9)
            vals["pw_hash"] = generate_password_hash(temp)
        if not vals:
            return err("Rien à modifier.")
        with engine.begin() as c:
            if not c.execute(select(db.users.c.id).where(db.users.c.id == uid)).first():
                abort(404)
            c.execute(update(db.users).where(db.users.c.id == uid).values(**vals))
            if temp:
                email = c.execute(select(db.users.c.email).where(db.users.c.id == uid)).scalar()
                c.execute(delete(db.pw_requests).where(db.pw_requests.c.email == email))
        return jsonify({"ok": True, "temp_password": temp})

    @app.get("/api/admin/orgs")
    def admin_orgs():
        u = auth("staff")
        with engine.begin() as c:
            q = select(db.orgs)
            if u["role"] == "manager":
                q = q.where(db.orgs.c.id == u["org_id"])
            out = []
            for o in c.execute(q).mappings():
                members = c.execute(select(func.count()).select_from(db.users).where(db.users.c.org_id == o["id"])).scalar()
                out.append({"id": o["id"], "name": o["name"], "code": o["code"], "seats": o["seats"], "members": members})
        return jsonify(out)

    @app.post("/api/admin/orgs")
    def admin_org_create():
        auth("admin")
        d = body()
        name = str(d.get("name", "")).strip()[:120]
        code = str(d.get("code", "")).strip() or "".join(secrets.choice(string.ascii_uppercase + string.digits) for _ in range(8))
        if len(name) < 2:
            return err("Nom de l'organisation requis.")
        if not CODE_RE.match(code):
            return err("Code : 3 à 24 caractères (lettres, chiffres, tiret).")
        try:
            seats = max(0, int(d.get("seats") or 0))
        except (TypeError, ValueError):
            return err("Nombre de places invalide.")
        with engine.begin() as c:
            if c.execute(select(db.orgs.c.id).where(func.lower(db.orgs.c.code) == code.lower())).first():
                return err("Ce code existe déjà.")
            oid = c.execute(insert(db.orgs).values(name=name, code=code, seats=seats, created_at=now())).inserted_primary_key[0]
        return jsonify({"id": oid, "code": code})

    @app.delete("/api/admin/orgs/<int:oid>")
    def admin_org_delete(oid):
        auth("admin")
        with engine.begin() as c:
            c.execute(update(db.users).where(db.users.c.org_id == oid).values(org_id=None))
            c.execute(delete(db.orgs).where(db.orgs.c.id == oid))
        return jsonify({"ok": True})

    @app.get("/api/admin/export.csv")
    def admin_export():
        u = auth("staff")
        with engine.begin() as c:
            rows = c.execute(select(db.users).where(scope_filter(u))).mappings().all()
            pr, dn = defaultdict(dict), defaultdict(set)
            for r in c.execute(select(db.progress)).mappings():
                pr[r["user_id"]][r["ex_id"]] = r
            for r in c.execute(select(db.lessons_done)).mappings():
                dn[r["user_id"]].add(r["lesson_id"])
            xp = {r[0]: int(r[1]) for r in c.execute(select(db.activity.c.user_id, func.sum(db.activity.c.xp)).group_by(db.activity.c.user_id))}
            certs = defaultdict(list)
            for r in c.execute(select(db.certificates.c.user_id, db.certificates.c.track)):
                certs[r[0]].append(r[1])
        out = io.StringIO()
        w = csv.writer(out, delimiter=";")
        tids = [t["id"] for t in content.TRACKS]
        w.writerow(["nom", "email", "role", "inscription", "derniere_activite", "xp", "progression_globale_%"] + [f"progression_{t}_%" for t in tids] + ["certificats"])
        for r in rows:
            p, d = pr[r["id"]], dn[r["id"]]
            w.writerow([_csv_safe(r["name"]), _csv_safe(r["email"]), r["role"], r["created_at"].strftime("%Y-%m-%d"),
                        r["last_seen"].strftime("%Y-%m-%d") if r["last_seen"] else "", xp.get(r["id"], 0), completion_for(p, d)]
                       + [track_progress(t, p, d)["pct"] for t in tids] + [",".join(certs.get(r["id"], []))])
        return Response("﻿" + out.getvalue(), mimetype="text/csv", headers={"Content-Disposition": "attachment; filename=apprenants.csv"})

    def _csv_safe(v):  # évite l'injection de formules dans Excel
        v = str(v)
        return "'" + v if v[:1] in ("=", "+", "-", "@") else v

    @app.get("/api/admin/inbox")
    def admin_inbox():
        auth("admin")
        with engine.begin() as c:
            msgs = c.execute(select(db.messages).order_by(db.messages.c.created_at.desc()).limit(50)).mappings().all()
            pw = c.execute(select(db.pw_requests).order_by(db.pw_requests.c.created_at.desc()).limit(50)).mappings().all()
        return jsonify({"messages": [{"id": m["id"], "name": m["name"], "email": m["email"], "body": m["body"], "date": m["created_at"].strftime("%d/%m/%Y %H:%M")} for m in msgs],
                        "pw_requests": [{"id": r["id"], "email": r["email"], "date": r["created_at"].strftime("%d/%m/%Y %H:%M")} for r in pw]})

    @app.delete("/api/admin/messages/<int:mid>")
    def admin_msg_delete(mid):
        auth("admin")
        with engine.begin() as c:
            c.execute(delete(db.messages).where(db.messages.c.id == mid))
        return jsonify({"ok": True})

    # ============================================================ corrigé, compétences, projets, portfolio
    @app.get("/api/exercises/<eid>/solution")
    def exercise_solution(eid):
        u = auth()
        ex, bad = get_exercise(u, eid)
        if bad:
            return bad
        with engine.begin() as c:
            row = c.execute(select(db.progress.c.solved).where(db.progress.c.user_id == u["id"], db.progress.c.ex_id == eid)).first()
        if not (row and row[0]):
            return err("Le corrigé détaillé s'ouvre une fois l'exercice réussi.", 403)
        out = {"solution": grading.solution_text(ex), "explain": ex["explain"]}
        if ex["type"] == "build":
            out["steps"] = [{"node": s["node"][0], "cfg": {k: v[0] for k, v in s["cfg"].items()}, "label": s["label"]} for s in ex["solution"]]
        return jsonify(out)

    @app.get("/api/skills")
    def skills():
        u = auth()
        with engine.begin() as c:
            prog, done, _ = user_state(c, u["id"])
        out = []
        for sid, title, desc, mods in SKILLS:
            mp = [module_progress(content.MODULE_BY_ID[m], prog, done) for m in mods]
            tot = sum(p["lessons"] + p["exercises"] for p in mp)
            got = sum(p["lessons_done"] + p["solved"] for p in mp)
            pct = round(got * 100 / tot) if tot else 0
            out.append({"id": sid, "title": title, "desc": desc, "pct": pct, "level": "Acquis" if pct >= 80 else "En cours" if pct >= 40 else "À travailler"})
        return jsonify({"skills": out, "name": u["name"]})

    PLATFORMS_OK = ("n8n", "make", "airtable", "autre")
    MISSION_KEYS = set(content.RECIPES_IDS) | {"final", "libre"}

    def project_row(r):
        return {"id": r["id"], "mission": r["mission"], "title": r["title"], "platform": r["platform"], "description": r["description"], "link": r["link"] or "",
                "status": r["status"], "score": r["score"], "feedback": r["feedback"] or "", "date": r["created_at"].strftime("%d/%m/%Y")}

    @app.get("/api/projects")
    def projects_list():
        u = auth()
        with engine.begin() as c:
            rows = c.execute(select(db.projects).where(db.projects.c.user_id == u["id"]).order_by(db.projects.c.created_at.desc())).mappings().all()
        return jsonify([project_row(r) for r in rows])

    @app.post("/api/projects")
    def project_submit():
        u = auth()
        d = body()
        mission = str(d.get("mission", ""))
        title = re.sub(r"\s+", " ", str(d.get("title", "")).strip())[:120]
        platform = str(d.get("platform", ""))
        desc = str(d.get("description", "")).strip()[:4000]
        link = str(d.get("link", "")).strip()[:300]
        if mission not in MISSION_KEYS:
            return err("Projet inconnu.")
        if len(title) < 3:
            return err("Donnez un titre à votre projet.")
        if platform not in PLATFORMS_OK:
            return err("Choisissez l'outil utilisé.")
        if len(desc) < 40:
            return err("Décrivez votre réalisation en au moins 40 caractères : objectif, étapes, gestion des erreurs, résultat.")
        if link and not re.match(r"^https?://[^\s]+$", link):
            return err("Le lien doit commencer par http:// ou https://.")
        with engine.begin() as c:
            n = c.execute(select(func.count()).select_from(db.projects).where(db.projects.c.user_id == u["id"])).scalar()
            if n >= 40:
                return err("Nombre maximum de projets atteint.")
            if c.execute(select(db.projects.c.id).where(db.projects.c.user_id == u["id"], db.projects.c.mission == mission,
                                                       db.projects.c.status == "submitted")).first():
                return err("Un projet de ce type est déjà en attente de correction.")
            pid = c.execute(insert(db.projects).values(user_id=u["id"], mission=mission, title=title, platform=platform, description=desc,
                                                       link=link or None, status="submitted", created_at=now())).inserted_primary_key[0]
        return jsonify({"id": pid})

    @app.get("/api/portfolio")
    def portfolio():
        u = auth()
        with engine.begin() as c:
            rows = c.execute(select(db.projects).where(db.projects.c.user_id == u["id"], db.projects.c.status == "validated")
                             .order_by(db.projects.c.reviewed_at.desc())).mappings().all()
        return jsonify({"name": u["name"], "projects": [project_row(r) for r in rows]})

    @app.get("/api/admin/projects")
    def admin_projects():
        u = auth("staff")
        status = request.args.get("status", "submitted")
        with engine.begin() as c:
            q = (select(db.projects, db.users.c.name.label("uname"), db.users.c.email.label("uemail"))
                 .select_from(db.projects.join(db.users, db.users.c.id == db.projects.c.user_id)).order_by(db.projects.c.created_at.desc()).limit(100))
            if status in ("submitted", "validated", "revision"):
                q = q.where(db.projects.c.status == status)
            if u["role"] == "manager":
                q = q.where(db.users.c.org_id == u["org_id"])
            rows = c.execute(q).mappings().all()
        return jsonify([dict(project_row(r), user=r["uname"], email=r["uemail"]) for r in rows])

    @app.post("/api/admin/projects/<int:pid>/review")
    def admin_project_review(pid):
        u = auth("staff")
        d = body()
        status = d.get("status")
        if status not in ("validated", "revision"):
            return err("Statut invalide.")
        try:
            score = None if d.get("score") in (None, "") else max(0, min(100, int(d.get("score"))))
        except (TypeError, ValueError):
            return err("Note invalide (0 à 100).")
        feedback = str(d.get("feedback", "")).strip()[:2000]
        if status == "revision" and len(feedback) < 5:
            return err("Expliquez ce qu'il faut corriger.")
        with engine.begin() as c:
            row = c.execute(select(db.projects, db.users.c.org_id.label("org")).select_from(db.projects.join(db.users, db.users.c.id == db.projects.c.user_id))
                            .where(db.projects.c.id == pid)).mappings().first()
            if not row or (u["role"] == "manager" and row["org"] != u["org_id"]):
                abort(404)
            c.execute(update(db.projects).where(db.projects.c.id == pid).values(status=status, score=score, feedback=feedback, reviewed_at=now()))
            owner = c.execute(select(db.users).where(db.users.c.id == row["user_id"])).mappings().first()
            if status == "validated":
                add_xp(c, row["user_id"], 100)
                maybe_master_certificate(c, dict(owner))
                award_badges(c, dict(owner))
        return jsonify({"ok": True})

    # ============================================================ paiement des offres
    def activate_payment(c, p):
        """Passe le paiement à « payé » et ajoute l'offre au compte (idempotent : sans effet si déjà payé)."""
        if p["status"] == "paid":
            return
        c.execute(update(db.payments).where(db.payments.c.id == p["id"]).values(status="paid", paid_at=now()))
        owner = c.execute(select(db.users).where(db.users.c.id == p["user_id"])).mappings().first()
        owned = plan_set(owner) - {"free"} | {p["plan"]}
        new = "expert" if owned & {"expert", "pro"} else ",".join(sorted(owned))
        c.execute(update(db.users).where(db.users.c.id == p["user_id"]).values(plan=new))

    def verify_and_activate(p):
        """Relit l'état du paiement chez le prestataire ; active l'offre seulement s'il est payé."""
        with engine.begin() as c:
            row = c.execute(select(db.payments).where(db.payments.c.id == p["id"])).mappings().first()
            if row["status"] == "paid" or not row["ext_id"]:
                return row["status"]
            try:
                st = payments.stripe_status(row["ext_id"]) if row["provider"] == "stripe" else payments.chargily_status(row["ext_id"])
            except payments.PaymentError as e:
                print("[automa] paiement:", e)
                return "pending"
            if st == "paid":
                activate_payment(c, row)
                return "paid"
            if st in ("failed", "expired"):
                c.execute(update(db.payments).where(db.payments.c.id == row["id"]).values(status="failed"))
                return "failed"
            return "pending"

    @app.post("/api/checkout")
    def checkout():
        u = auth()
        d = body()
        plan, provider, method = str(d.get("plan", "")), str(d.get("provider", "")), d.get("method")
        if plan not in OFFERS:
            return err("Offre inconnue.")
        offer = OFFERS[plan]
        if provider not in providers_for(offer):
            return err("Ce moyen de paiement n'est pas disponible pour cette offre.")
        if plan in plan_set(u) or "expert" in plan_set(u) or "pro" in plan_set(u):
            return err("Vous avez déjà accès à cette offre.")
        currency, amount = ("eur", offer["eur"]) if provider == "stripe" else ("dzd", offer["dzd"])
        with engine.begin() as c:
            pid = c.execute(insert(db.payments).values(user_id=u["id"], provider=provider, plan=plan, amount=amount, currency=currency, status="pending", created_at=now())).inserted_primary_key[0]
        base = base_url()
        try:
            if provider == "stripe":
                chk = payments.stripe_create(amount * 100, currency, f"{brand['name']} — {offer['title']}", f"{base}/#/paiement/{pid}", f"{base}/#/tarifs", pid, u["email"])
            else:
                chk = payments.chargily_create(amount, f"{base}/#/paiement/{pid}", f"{base}/#/tarifs", f"{base}/api/webhook/chargily", f"{brand['name']} — {offer['title']}", pid, method)
        except (payments.PaymentError, Exception) as e:  # réseau, clé invalide…
            print("[automa] checkout:", repr(e)[:200])
            with engine.begin() as c:
                c.execute(update(db.payments).where(db.payments.c.id == pid).values(status="failed"))
            return err("Le service de paiement est momentanément indisponible. Réessayez dans un instant.", 502)
        with engine.begin() as c:
            c.execute(update(db.payments).where(db.payments.c.id == pid).values(ext_id=chk["id"]))
        return jsonify({"url": chk["url"], "payment": pid})

    @app.get("/api/payments/<int:pid>/confirm")
    def payment_confirm(pid):
        u = auth()
        with engine.begin() as c:
            p = c.execute(select(db.payments).where(db.payments.c.id == pid, db.payments.c.user_id == u["id"])).mappings().first()
        if not p:
            abort(404)
        status = verify_and_activate(p)
        with engine.begin() as c:
            plan = c.execute(select(db.users.c.plan).where(db.users.c.id == u["id"])).scalar()
        return jsonify({"status": status, "offer": p["plan"], "plan": plan})

    def find_payment(provider, ext_id):
        with engine.begin() as c:
            return c.execute(select(db.payments).where(db.payments.c.provider == provider, db.payments.c.ext_id == ext_id)).mappings().first()

    @app.post("/api/webhook/stripe")
    def webhook_stripe():
        raw = request.get_data()
        if env("STRIPE_WEBHOOK_SECRET") and not payments.stripe_valid_signature(raw, request.headers.get("Stripe-Signature", "")):
            return err("signature invalide", 403)
        ev = request.get_json(silent=True) or {}
        if ev.get("type") in ("checkout.session.completed", "checkout.session.async_payment_succeeded"):
            p = find_payment("stripe", str(((ev.get("data") or {}).get("object") or {}).get("id", "")))
            if p:
                verify_and_activate(p)
        return jsonify({"ok": True})

    @app.post("/api/webhook/chargily")
    def webhook_chargily():
        raw = request.get_data()
        if not payments.chargily_valid_signature(raw, request.headers.get("signature", "")):
            return err("signature invalide", 403)
        ev = request.get_json(silent=True) or {}
        p = find_payment("chargily", str(((ev.get("data") or {}).get("id")) or ev.get("id") or ""))
        if p:
            verify_and_activate(p)
        return jsonify({"ok": True})

    @app.get("/api/admin/payments")
    def admin_payments():
        auth("admin")
        with engine.begin() as c:
            rows = c.execute(select(db.payments, db.users.c.name.label("uname"), db.users.c.email.label("uemail"))
                             .select_from(db.payments.join(db.users, db.users.c.id == db.payments.c.user_id))
                             .order_by(db.payments.c.created_at.desc()).limit(100)).mappings().all()
        return jsonify([{"id": r["id"], "user": r["uname"], "email": r["uemail"], "provider": r["provider"], "plan": r["plan"], "amount": r["amount"],
                         "currency": r["currency"].upper(), "status": r["status"], "date": r["created_at"].strftime("%d/%m/%Y %H:%M")} for r in rows])

    # mot de passe de secours de l'administrateur
    new_pw = env("ADMIN_RESET_PASSWORD", "")
    if len(new_pw) >= 8:
        with engine.begin() as c:
            for mail in admin_emails:
                c.execute(update(db.users).where(db.users.c.email == mail).values(pw_hash=generate_password_hash(new_pw)))

    app.engine = engine
    return app


app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5055)), debug=bool(os.environ.get("FLASK_DEBUG")))
