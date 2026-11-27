"""Constructeurs d'exercices. Les réponses restent côté serveur (voir content/__init__.py: sanitize)."""


def qcm(id, prompt, options, answer, explain, hint="", multi=False):
    ans = [answer] if isinstance(answer, int) else list(answer)
    return {"id": id, "type": "qcm", "prompt": prompt, "options": options, "answer": ans,
            "multi": multi or len(ans) > 1, "explain": explain, "hint": hint}


def tf(id, prompt, answer, explain, hint=""):
    return {"id": id, "type": "tf", "prompt": prompt, "answer": bool(answer), "explain": explain, "hint": hint}


def order(id, prompt, items, explain, hint=""):
    """items = liste dans le BON ordre ; le client la mélange."""
    return {"id": id, "type": "order", "prompt": prompt, "items": items, "explain": explain, "hint": hint}


def match(id, prompt, pairs, explain, hint=""):
    """pairs = [(gauche, droite), ...] ; le client mélange la colonne de droite."""
    return {"id": id, "type": "match", "prompt": prompt, "pairs": [list(p) for p in pairs], "explain": explain, "hint": hint}


def fill(id, prompt, blanks, explain, hint=""):
    """prompt contient {0}, {1}… ; blanks = [(options, index_bonne_reponse), ...]"""
    return {"id": id, "type": "fill", "prompt": prompt,
            "blanks": [{"options": b[0], "answer": b[1]} for b in blanks], "explain": explain, "hint": hint}


def expr(id, platform, prompt, data, accept, explain, hint=""):
    """Écrire une expression. data = JSON d'exemple (dict). accept = liste d'expressions acceptées."""
    return {"id": id, "type": "expr", "platform": platform, "prompt": prompt, "data": data,
            "accept": accept, "explain": explain, "hint": hint}


def debug(id, platform, prompt, steps, bug_step, fixes, fix_answer, explain, hint=""):
    """Scénario avec un bug : trouver l'étape fautive (index) puis la bonne correction."""
    return {"id": id, "type": "debug", "platform": platform, "prompt": prompt, "steps": steps,
            "bug_step": bug_step, "fixes": fixes, "fix_answer": fix_answer, "explain": explain, "hint": hint}


def lesson(id, title, minutes, body, exercises=()):
    return {"id": id, "title": title, "minutes": minutes, "body": body.strip(), "exercises": list(exercises)}


def module(id, track, title, summary, icon, level, lessons):
    return {"id": id, "track": track, "title": title, "summary": summary, "icon": icon,
            "level": level, "lessons": lessons}
