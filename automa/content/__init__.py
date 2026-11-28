"""Assemblage du catalogue de formation : parcours → modules → leçons → exercices.

Les solutions restent sur le serveur : `public_exercise()` retire les réponses avant d'envoyer
un exercice au navigateur (l'évaluation se fait dans grading.py).
"""
import hashlib
import random

from . import airtable, catalog, fond, glossary, ia, ia2, make, n8n, n8n2, pro
from .recipes import RECIPES, roi, steps_for
from .helpers import lesson, module

TRACKS = [
    {"id": "fond", "title": "Fondamentaux de l'automatisation", "icon": "🧱", "color": "#2dd4bf",
     "summary": "Le socle commun : déclencheurs, API, JSON, authentification, choix des process et calcul du ROI.",
     "audience": "Tout le monde — à faire en premier.", "exam": True},
    {"id": "make", "title": "Maîtriser Make", "icon": "🟣", "color": "#a78bfa",
     "summary": "Scénarios, bundles, formules, routeurs, itérateurs, agrégateurs, data stores et gestion des erreurs.",
     "audience": "Équipes qui veulent démarrer vite avec une interface très visuelle.", "exam": True},
    {"id": "airtable", "title": "Maîtriser Airtable", "icon": "🗃️", "color": "#38bdf8",
     "summary": "Bases, tables, champs, relations, formules, vues, formulaires, interfaces, API et connexion à Make et n8n.",
     "audience": "Pour donner une mémoire fiable à vos automatisations.", "exam": True},
    {"id": "n8n", "title": "Maîtriser n8n", "icon": "🟠", "color": "#ff6d8a",
     "summary": "Workflows, items, expressions, connecteurs administratifs, erreurs, sécurité et auto-hébergement.",
     "audience": "Équipes qui veulent de la puissance et la maîtrise des données.", "exam": True},
    {"id": "ia", "title": "IA et agents", "icon": "🤖", "color": "#ff9f43",
     "summary": "Extraire, classer, résumer ; appeler ChatGPT et Claude par API ; prompts structurés ; agents, garde-fous, RGPD et coûts.",
     "audience": "Une fois Make ou n8n en main.", "exam": True},
    {"id": "miss", "title": "Projets professionnels", "icon": "🎯", "color": "#34d399",
     "summary": "21 projets réels (facturation, CRM, rendez-vous, assistant IA, stock, agence, garage, formation, système complet…) à construire sur n8n ET Make.",
     "audience": "Après les modules d'outils : on passe à la pratique.", "exam": False, "missions_required": 16},
    {"id": "pro", "title": "Professionnaliser son activité", "icon": "🤝", "color": "#fbbf24",
     "summary": "Rendez-vous de découverte, cahier des charges, chiffrage, tests et recette, documentation, maintenance, contrat et RGPD.",
     "audience": "Pour proposer ses automatisations à des clients.", "exam": True},
]

RECIPES_IDS = [r["id"] for r in RECIPES]
EXAM_PASS = 70  # pourcentage
EXAM_MAX_QUESTIONS = 20
EXAM_MINUTES = 30
PASS_LESSONS_RATIO = 0.8
EXAM_TYPES = ("qcm", "tf", "fill", "order", "match", "expr", "debug")

# étapes interchangeables (même groupe = ordre libre) dans les missions
SWAPPABLE = {
    "r-factures": [("drive_upload", "sheet_append")],
    "r-onboarding": [("task_create", "calendar_create")],
    "r-contrats": [("email_send", "calendar_create", "sheet_update")],
}
MISSION_GROUPS = [
    ("m-x1", "Finance et facturation", "💶", "Factures, facturation, notes de frais et relances : les process les plus rentables à automatiser.", ["r-facturation", "r-factures", "r-notes-frais", "r-relances"]),
    ("m-x2", "Ressources humaines", "🧑‍🤝‍🧑", "Onboarding, congés et candidatures — avec validations humaines et RGPD.", ["r-onboarding", "r-conges", "r-candidatures"]),
    ("m-x3", "Administration, support et direction", "🏢", "Tri d'e-mails, archivage, comptes-rendus, rapports, contrats et portail interne.",
     ["r-tri-support", "r-archivage", "r-compte-rendu", "r-rapport", "r-contrats", "r-webhook-demande"]),
    ("m-x4", "Commercial et relation client", "📇", "CRM intelligent, rendez-vous, assistant IA pour les e-mails et gestion des commandes et du stock.",
     ["r-crm-relances", "r-rdv", "r-assistant-ia", "r-stock"]),
    ("m-x5", "Projets par métier", "🏠", "Agence immobilière, garage, organisme de formation : adapter un système à un secteur.",
     ["r-agence", "r-garage", "r-formation"]),
    ("m-x6", "Projet de synthèse", "🏢", "Assembler webhook, base, IA, documents, validation humaine, alertes et gestion d'erreurs dans un système complet.",
     ["r-systeme-complet"]),
]


def _dedupe_label(s):
    return s["label"]


def _mission_body(r):
    n8n_steps = steps_for(r, "n8n")
    make_steps = steps_for(r, "make")
    lines = [f"## Le problème\n{r['problem']}\n",
             f"**Volume :** {r['volume']} · **Temps économisé :** {r['minutes_saved']} min par occurrence · **Gain estimé :** ≈ {roi(r)} €/mois\n",
             "## Le scénario cible"]
    for i, s in enumerate(n8n_steps, 1):
        lines.append(f"{i}. {catalog.NODES[s['node']]['icon']} {s['label']}")
    extra = [s for s in make_steps if s["only"] == "make"]
    if extra:
        lines.append("\n> 🟣 **Sur Make**, ajoutez un **" + ", ".join(catalog.node_name(s["node"], "make") for s in extra) +
                     "** : les tableaux (pièces jointes, lignes) doivent être éclatés en bundles. Sur n8n, les nœuds traitent chaque item automatiquement.")
    lines.append("\n## Pièges à anticiper")
    lines += [f"- {p}" for p in r["pitfalls"]]
    lines.append("\n## À vous de jouer\nConstruisez le scénario ci-dessous **avec la bonne brique ET les bons réglages**. Vous pouvez le faire sur n8n puis sur Make : le vocabulaire change, la logique reste la même.")
    return "\n".join(lines)


def _build_exercise(r, platform):
    steps = steps_for(r, platform)
    sol = []
    group_of = {}
    for gi, grp in enumerate(SWAPPABLE.get(r["id"], [])):
        for n in grp:
            group_of[n] = f"g{gi}"
    for s in steps:
        sol.append({"node": [s["node"]], "cfg": {k: list(v) for k, v in s["cfg"].items()},
                    "grp": group_of.get(s["node"]), "label": s["label"], "log": s["log"]})
    needed = list(dict.fromkeys(s["node"] for s in steps))  # sans doublon (une brique peut servir plusieurs fois)
    rng = random.Random(int(hashlib.md5(f"{r['id']}{platform}".encode()).hexdigest()[:8], 16))
    others = [n for n in catalog.available(platform) if n not in needed and not n.startswith("trigger_manual")]
    rng.shuffle(others)
    palette = needed + others[:8]
    order_cat = {"trigger": 0, "action": 1, "logic": 2, "error": 3}
    palette.sort(key=lambda n: (order_cat[catalog.NODES[n]["cat"]], n))
    brand = "n8n" if platform == "n8n" else "Make"
    return {"id": f"b-{r['id']}-{platform}", "type": "build", "platform": platform, "recipe": r["id"],
            "title": f"{r['title']} ({brand})",
            "prompt": f"**Mission** — {r['problem']}\n\nConstruisez le {'workflow' if platform == 'n8n' else 'scénario'} {brand} dans l'ordre, avec les bons réglages.",
            "palette": palette, "solution": sol, "explain": r["roi_note"],
            "hint": "Commencez par le déclencheur, puis pensez : données → règle → action → notification. Survolez une brique pour lire son rôle."}


def _make_missions():
    mods, exs = [], []
    for mid, title, icon, summary, rids in MISSION_GROUPS:
        lessons = []
        for rid in rids:
            r = next(x for x in RECIPES if x["id"] == rid)
            ex = [_build_exercise(r, "n8n"), _build_exercise(r, "make")]
            lessons.append(lesson(f"x-{rid}", f"{r['icon']} {r['title']}", 12, _mission_body(r), ex))
        mods.append(module(mid, "miss", title, summary, icon, "Pratique", lessons))
    return mods


def _all_modules():
    return fond.MODULES + make.MODULES + airtable.MODULES + n8n.MODULES + n8n2.MODULES + ia.MODULES + ia2.MODULES + _make_missions() + pro.MODULES


from .objectives import OBJECTIVES, PREREQ  # noqa: E402
from .videos import video_for  # noqa: E402

MODULES = _all_modules()
for _m in MODULES:
    for _l in _m["lessons"]:
        if _l["id"].startswith("x-"):
            _r = next(x for x in RECIPES if x["id"] == _l["id"][2:])
            _l["objectives"] = [f"Construire « {_r['title']} » sur n8n puis sur Make", "Anticiper les exceptions et les pièges de ce cas réel", f"Chiffrer le gain : ≈ {roi(_r)} € par mois"]
        else:
            _l["objectives"] = [o.strip() for o in OBJECTIVES.get(_l["id"], "").split("|") if o.strip()]
        _l["prereq"] = PREREQ[_m["track"]]
        _l["videos"] = video_for(_l["id"], _l["title"])
MODULE_BY_ID = {m["id"]: m for m in MODULES}
LESSON_BY_ID = {}
EXERCISE_BY_ID = {}
EXERCISE_CTX = {}  # id -> (track, module id, lesson id)
for m in MODULES:
    for l in m["lessons"]:
        LESSON_BY_ID[l["id"]] = (m, l)
        for ex in l["exercises"]:
            EXERCISE_BY_ID[ex["id"]] = ex
            EXERCISE_CTX[ex["id"]] = (m["track"], m["id"], l["id"])
TRACK_BY_ID = {t["id"]: t for t in TRACKS}


def track_modules(track_id):
    return [m for m in MODULES if m["track"] == track_id]


def track_exercises(track_id):
    return [ex for m in track_modules(track_id) for l in m["lessons"] for ex in l["exercises"]]


def exam_pool(track_id):
    return [ex["id"] for ex in track_exercises(track_id) if ex["type"] in EXAM_TYPES]


def exam_size(track_id):
    pool = len(exam_pool(track_id))
    return min(EXAM_MAX_QUESTIONS, max(5, pool // 2)) if pool else 0


# ------------------------------------------------------------------ exposition publique
def public_exercise(ex, rng=None):
    rng = rng or random.Random()
    t = ex["type"]
    out = {"id": ex["id"], "type": t, "prompt": ex.get("prompt", ""), "has_hint": bool(ex.get("hint"))}
    if t == "qcm":
        out.update(options=ex["options"], multi=ex["multi"])
    elif t == "order":
        items = list(ex["items"])
        while True:
            rng.shuffle(items)
            if items != ex["items"] or len(items) < 2:
                break
        out["items"] = items
    elif t == "match":
        right = [p[1] for p in ex["pairs"]]
        rng.shuffle(right)
        out.update(left=[p[0] for p in ex["pairs"]], right=right)
    elif t == "fill":
        out["blanks"] = [{"options": b["options"]} for b in ex["blanks"]]
    elif t == "expr":
        out.update(platform=ex["platform"], data=ex["data"])
    elif t == "debug":
        out.update(platform=ex["platform"], steps=ex["steps"], fixes=ex["fixes"])
    elif t == "build":
        out.update(platform=ex["platform"], title=ex["title"], palette=ex["palette"], expected=len(ex["solution"]), recipe=ex["recipe"])
    return out


def public_lesson(m, l, rng=None):
    return {"id": l["id"], "title": l["title"], "minutes": l["minutes"], "body": l["body"],
            "objectives": l.get("objectives", []), "prereq": l.get("prereq", ""), "videos": l.get("videos", []),
            "module": {"id": m["id"], "title": m["title"], "track": m["track"]},
            "exercises": [public_exercise(e, rng) for e in l["exercises"]]}


def outline():
    """Plan complet sans corps de leçon ni réponses."""
    out = []
    for t in TRACKS:
        mods = []
        for m in track_modules(t["id"]):
            mods.append({"id": m["id"], "title": m["title"], "summary": m["summary"], "icon": m["icon"], "level": m["level"],
                         "minutes": sum(l["minutes"] for l in m["lessons"]),
                         "lessons": [{"id": l["id"], "title": l["title"], "minutes": l["minutes"],
                                      "exercises": [e["id"] for e in l["exercises"]]} for l in m["lessons"]]})
        out.append({**t, "modules": mods, "exercise_count": len(track_exercises(t["id"])),
                    "exam_questions": exam_size(t["id"]) if t["exam"] else 0})
    return out


def recipe_public(r):
    return {"id": r["id"], "dept": r["dept"], "level": r["level"], "icon": r["icon"], "title": r["title"],
            "problem": r["problem"], "volume": r["volume"], "apps": r["apps"], "pitfalls": r["pitfalls"],
            "minutes_saved": r["minutes_saved"], "hourly": r["hourly"], "roi_month": roi(r), "roi_note": r["roi_note"],
            "steps": {p: [{"node": s["node"], "label": s["label"], "name": catalog.node_name(s["node"], p),
                           "icon": catalog.NODES[s["node"]]["icon"],
                           "config": {catalog.NODES[s["node"]]["fields"][k]["label"]: v[0] for k, v in s["cfg"].items()}}
                          for s in steps_for(r, p)] for p in catalog.PLATFORMS},
            "mission": {p: f"x-{r['id']}" for p in catalog.PLATFORMS}}


# ------------------------------------------------------------------ validation (tests + démarrage)
def validate():
    import grading
    errors = []
    seen = set()
    lessons_seen = set()
    for m in MODULES:
        if not m["lessons"]:
            errors.append(f"module {m['id']} sans leçon")
        for l in m["lessons"]:
            if l["id"] in lessons_seen:
                errors.append(f"leçon dupliquée {l['id']}")
            lessons_seen.add(l["id"])
            if len(l["body"]) < 80:
                errors.append(f"leçon {l['id']} trop courte")
            for ex in l["exercises"]:
                i = ex["id"]
                if i in seen:
                    errors.append(f"exercice dupliqué {i}")
                seen.add(i)
                try:
                    errors += _check_exercise(ex, grading)
                except Exception as e:  # pragma: no cover
                    errors.append(f"{i}: {e!r}")
    for r in RECIPES:
        for s in r["steps"]:
            if s["node"] not in catalog.NODES:
                errors.append(f"{r['id']}: brique inconnue {s['node']}")
    return errors


def _check_exercise(ex, grading):
    errs, i, t = [], ex["id"], ex["type"]
    if t == "qcm":
        if not ex["answer"] or any(a < 0 or a >= len(ex["options"]) for a in ex["answer"]):
            errs.append(f"{i}: réponse hors options")
        if len(ex["options"]) < 2:
            errs.append(f"{i}: options insuffisantes")
        if ex["multi"] != (len(ex["answer"]) > 1):
            errs.append(f"{i}: multi incohérent")
    elif t == "tf":
        if not isinstance(ex["answer"], bool):
            errs.append(f"{i}: réponse vrai/faux invalide")
    elif t == "order":
        if len(ex["items"]) < 3 or len(set(ex["items"])) != len(ex["items"]):
            errs.append(f"{i}: items invalides")
    elif t == "match":
        if len({p[0] for p in ex["pairs"]}) != len(ex["pairs"]) or len({p[1] for p in ex["pairs"]}) != len(ex["pairs"]):
            errs.append(f"{i}: paires non uniques")
    elif t == "fill":
        import re
        found = sorted(int(x) for x in re.findall(r"\{(\d+)\}", ex["prompt"]))
        if found != list(range(len(ex["blanks"]))):
            errs.append(f"{i}: trous incohérents")
        for b in ex["blanks"]:
            if not 0 <= b["answer"] < len(b["options"]):
                errs.append(f"{i}: réponse de trou hors options")
    elif t == "expr":
        if not ex["accept"]:
            errs.append(f"{i}: aucune expression acceptée")
        for a in ex["accept"]:
            if not grading.grade(ex, a)["correct"]:
                errs.append(f"{i}: l'expression acceptée {a!r} n'est pas validée")
    elif t == "debug":
        if not (0 <= ex["bug_step"] < len(ex["steps"])) or not (0 <= ex["fix_answer"] < len(ex["fixes"])):
            errs.append(f"{i}: indices debug invalides")
    elif t == "build":
        plat = ex["platform"]
        for n in ex["palette"]:
            if n not in catalog.NODES or plat not in catalog.NODES[n]["only"]:
                errs.append(f"{i}: brique {n} indisponible sur {plat}")
        for k, st in enumerate(ex["solution"]):
            for n in st["node"]:
                if n not in ex["palette"]:
                    errs.append(f"{i}: étape {k} hors palette")
            for field, ok in st["cfg"].items():
                node = st["node"][0]
                opts = catalog.NODES[node]["fields"].get(field, {}).get("options", [])
                for v in ok:
                    if v not in opts:
                        errs.append(f"{i}: valeur {v!r} invalide pour {node}.{field}")
        sol = [{"node": s["node"][0], "cfg": {k: v[0] for k, v in s["cfg"].items()}} for s in ex["solution"]]
        if not grading.grade(ex, sol)["correct"]:
            errs.append(f"{i}: la solution ne se valide pas elle-même")
    else:
        errs.append(f"{i}: type inconnu {t}")
    return errs
