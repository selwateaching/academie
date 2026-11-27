"""Correction des exercices (toujours côté serveur : les solutions ne quittent jamais le serveur)."""
import itertools
import re


def _result(correct, score, **extra):
    return {"correct": bool(correct), "score": round(float(score), 3), **extra}


# ------------------------------------------------------------------ expressions
def norm_expr(s, platform):
    """Normalise une expression : accolades externes, espaces hors guillemets, guillemets doubles ;
    pour Make, les virgules hors chaînes deviennent des points-virgules."""
    s = (s or "").strip()
    m = re.fullmatch(r"=?\s*\{\{(.*)\}\}\s*", s, re.S)
    if m:
        s = m.group(1)
    out, quote = [], None
    for ch in s:
        if quote:
            if ch == quote:
                out.append('"')
                quote = None
            else:
                out.append(ch)
        elif ch in "\"'":
            quote = ch
            out.append('"')
        elif ch.isspace():
            continue
        elif ch == "," and platform == "make":
            out.append(";")
        else:
            out.append(ch)
    return "".join(out)


def grade_expr(ex, answer):
    given = norm_expr(str(answer or ""), ex["platform"])
    ok = bool(given) and any(given == norm_expr(a, ex["platform"]) for a in ex["accept"])
    return _result(ok, 1.0 if ok else 0.0)


# ------------------------------------------------------------------ constructeur de scénario
def _step_score(sol, user):
    """(score 0..1, statut, champs fautifs)"""
    if user is None:
        return 0.0, "missing", []
    if user.get("node") not in sol["node"]:
        return 0.0, "wrong_node", []
    fields = sol["cfg"]
    cfg = user.get("cfg")
    cfg = cfg if isinstance(cfg, dict) else {}
    bad = [f for f, ok in fields.items() if cfg.get(f) not in ok]
    return (1 + len(fields) - len(bad)) / (1 + len(fields)), ("ok" if not bad else "bad_cfg"), bad


def grade_build(ex, answer, reveal=False):
    sol = ex["solution"]
    user = [u for u in (answer if isinstance(answer, list) else []) if isinstance(u, dict)][:30]
    per_user = [None] * len(user)
    total = 0.0
    i = 0
    while i < len(sol):
        grp = sol[i].get("grp")
        j = i + 1
        if grp:
            while j < len(sol) and sol[j].get("grp") == grp:
                j += 1
        run = list(range(i, j))
        slots = [user[k] if k < len(user) else None for k in run]
        best = None
        for perm in itertools.permutations(range(len(run))):
            sc = [_step_score(sol[run[p]], slots[idx]) for idx, p in enumerate(perm)]
            if best is None or sum(s[0] for s in sc) > sum(s[0] for s in best):
                best = sc
        for idx, k in enumerate(run):
            total += best[idx][0]
            if k < len(user):
                per_user[k] = best[idx]
        i = j
    denom = max(len(sol), len(user)) or 1
    score = total / denom
    feedback = []
    for k, u in enumerate(user):
        if per_user[k] is None:
            feedback.append({"i": k, "status": "extra", "fields": []})
        else:
            feedback.append({"i": k, "status": per_user[k][1], "fields": per_user[k][2]})
    correct = len(user) == len(sol) and all(f["status"] == "ok" for f in feedback)
    out = _result(correct, 1.0 if correct else min(score, 0.99), feedback=feedback, missing=max(0, len(sol) - len(user)))
    if correct:
        out["run_log"] = [{"label": s["label"], "log": s["log"]} for s in sol]
    elif reveal:
        out["solution"] = [{"node": s["node"][0], "cfg": {k: v[0] for k, v in s["cfg"].items()}, "label": s["label"]} for s in sol]
    return out


# ------------------------------------------------------------------ autres types
def grade(ex, answer, reveal=False):
    t = ex["type"]
    if t == "qcm":
        try:
            given = sorted({int(a) for a in (answer if isinstance(answer, list) else [answer])})
        except (TypeError, ValueError):
            return _result(False, 0)
        ok = given == sorted(ex["answer"])
        return _result(ok, 1 if ok else 0)
    if t == "tf":
        ok = isinstance(answer, bool) and answer == ex["answer"]
        return _result(ok, 1 if ok else 0)
    if t == "order":
        given = answer if isinstance(answer, list) else []
        ok = given == ex["items"]
        pos = sum(1 for a, b in zip(given, ex["items"]) if a == b)
        return _result(ok, pos / len(ex["items"]))
    if t == "match":
        given = answer if isinstance(answer, dict) else {}
        good = sum(1 for l, r in ex["pairs"] if given.get(l) == r)
        return _result(good == len(ex["pairs"]), good / len(ex["pairs"]))
    if t == "fill":
        given = answer if isinstance(answer, list) else []
        good = sum(1 for k, b in enumerate(ex["blanks"]) if k < len(given) and given[k] == b["answer"])
        return _result(good == len(ex["blanks"]), good / len(ex["blanks"]))
    if t == "expr":
        return grade_expr(ex, answer)
    if t == "debug":
        a = answer if isinstance(answer, dict) else {}
        s_ok = a.get("step") == ex["bug_step"]
        f_ok = a.get("fix") == ex["fix_answer"]
        return _result(s_ok and f_ok, (0.5 if s_ok else 0) + (0.5 if f_ok else 0), step_ok=s_ok, fix_ok=f_ok)
    if t == "build":
        return grade_build(ex, answer, reveal)
    raise ValueError(t)


def solution_text(ex):
    """Bonne réponse lisible (affichée après réussite ou après trop d'échecs)."""
    t = ex["type"]
    if t == "qcm":
        return " ; ".join(ex["options"][i] for i in ex["answer"])
    if t == "tf":
        return "Vrai" if ex["answer"] else "Faux"
    if t == "order":
        return " → ".join(ex["items"])
    if t == "match":
        return " ; ".join(f"{l} ↔ {r}" for l, r in ex["pairs"])
    if t == "fill":
        return " · ".join(b["options"][b["answer"]] for b in ex["blanks"])
    if t == "expr":
        return ex["accept"][0]
    if t == "debug":
        return f"Étape fautive : {ex['steps'][ex['bug_step']]} — correction : {ex['fixes'][ex['fix_answer']]}"
    return ""
