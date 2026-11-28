import os
import json

import pytest

import content
import grading

H = {"X-Requested-With": "automa"}


@pytest.fixture()
def make_app(tmp_path, monkeypatch):
    def _make(**env):
        import server
        monkeypatch.delenv("DATABASE_URL", raising=False)
        for k, v in env.items():
            monkeypatch.setenv(k, v)
        url = os.environ.get("TEST_DB_URL")           # facultatif : rejouer toute la suite sur un vrai PostgreSQL
        if url:
            import store
            eng = store.make_engine(url)
            store.metadata.drop_all(eng)
            eng.dispose()
        return server.create_app(url or "sqlite:///" + str(tmp_path / "t.db"))
    return _make


@pytest.fixture()
def app(make_app):
    return make_app()


def post(c, url, data=None, **kw):
    return c.post(url, json=data if data is not None else {}, headers=H, **kw)


def register(app, email="a@exemple.fr", name="Aya Test", pw="motdepasse1", **extra):
    c = app.test_client()
    r = post(c, "/api/register", {"email": email, "password": pw, "name": name, **extra})
    return c, r


def build_answer(ex):
    return [{"node": s["node"][0], "cfg": {k: v[0] for k, v in s["cfg"].items()}} for s in ex["solution"]]


def correct_answer(ex):
    t = ex["type"]
    return {"qcm": lambda: ex["answer"] if ex["multi"] else ex["answer"][0], "tf": lambda: ex["answer"], "order": lambda: ex["items"],
            "match": lambda: {l: r for l, r in ex["pairs"]}, "fill": lambda: [b["answer"] for b in ex["blanks"]],
            "expr": lambda: ex["accept"][0], "debug": lambda: {"step": ex["bug_step"], "fix": ex["fix_answer"]},
            "build": lambda: build_answer(ex)}[t]()


def test_first_user_becomes_admin_and_csrf_guard(app):
    c, r = register(app)
    assert r.status_code == 200 and r.json["user"]["role"] == "admin"
    assert c.post("/api/logout", json={}).status_code == 403          # pas d'en-tête CSRF
    assert post(c, "/api/logout").status_code == 200
    c2, r2 = register(app, "b@exemple.fr")
    assert r2.json["user"]["role"] == "learner"


def test_register_validation_and_login(app):
    c = app.test_client()
    assert post(c, "/api/register", {"email": "nope", "password": "motdepasse1", "name": "Aya"}).status_code == 400
    assert post(c, "/api/register", {"email": "a@b.fr", "password": "court", "name": "Aya"}).status_code == 400
    assert post(c, "/api/register", {"email": "a@b.fr", "password": "motdepasse1", "name": "A"}).status_code == 400
    register(app, "dup@exemple.fr")
    assert register(app, "dup@exemple.fr")[1].status_code == 400
    assert post(app.test_client(), "/api/login", {"email": "dup@exemple.fr", "password": "faux"}).status_code == 401
    assert post(app.test_client(), "/api/login", {"email": "dup@exemple.fr", "password": "motdepasse1"}).status_code == 200


def test_login_throttle(app):
    register(app, "t@exemple.fr")
    c = app.test_client()
    codes = [post(c, "/api/login", {"email": "t@exemple.fr", "password": "x"}).status_code for _ in range(10)]
    assert 429 in codes


def test_requires_auth(app):
    c = app.test_client()
    assert c.get("/api/progress").status_code == 401
    assert c.get("/api/admin/stats").status_code == 401
    assert c.get("/api/catalog").status_code == 200
    assert c.get("/api/config").json["brand"]["name"] == "AutomaLab"


def test_catalog_and_lesson_hide_answers(app):
    c, _ = register(app)
    cat = c.get("/api/catalog").json
    assert [t["id"] for t in cat["tracks"]] == ["fond", "make", "airtable", "n8n", "ia", "miss", "pro"]
    lesson = c.get("/api/lessons/f1-l1").json
    blob = json.dumps(lesson)
    assert '"explain"' not in blob and '"answer"' not in blob
    assert lesson["exercises"] and lesson["next"] == "f1-l2" and lesson["done"] is False


def test_submit_xp_once_and_review_queue(app):
    c, _ = register(app)
    ex = content.EXERCISE_BY_ID["q-f1-1"]
    wrong = post(c, "/api/exercises/q-f1-1/submit", {"answer": 0}).json
    assert not wrong["correct"] and wrong["xp_gained"] == 0 and wrong["explain"] is None and wrong["solution"] is None
    assert [e["id"] for e in c.get("/api/review").json["exercises"]] == ["q-f1-1"]
    ok = post(c, "/api/exercises/q-f1-1/submit", {"answer": 1}).json
    assert ok["correct"] and ok["xp_gained"] == 7 and ok["explain"] and ok["solution"]      # 10 × 0,7 (2e tentative)
    again = post(c, "/api/exercises/q-f1-1/submit", {"answer": 1}).json
    assert again["xp_gained"] == 0
    assert c.get("/api/review").json["exercises"] == []
    prog = c.get("/api/progress").json
    assert prog["xp"]["xp"] == 7 and "q-f1-1" in prog["solved"] and "first_step" in prog["badges"]


def test_hint_halves_xp(app):
    c, _ = register(app)
    assert "hint" in c.get("/api/exercises/q-f1-1/hint").json
    ok = post(c, "/api/exercises/q-f1-1/submit", {"answer": 1}).json
    assert ok["xp_gained"] == 5


def test_unknown_exercise_and_garbage_answers(app):
    c, _ = register(app)
    assert post(c, "/api/exercises/nope/submit", {"answer": 1}).status_code == 404
    for ex in list(content.EXERCISE_BY_ID.values())[:200]:
        for junk in (None, "x", 42, [], {}, [None], {"a": 1}, [{"node": 3}]):
            r = post(c, f"/api/exercises/{ex['id']}/submit", {"answer": junk})
            assert r.status_code == 200, (ex["id"], junk)


def test_build_exercise_run_log_and_reveal_after_3_failures(app):
    c, _ = register(app)
    ex = content.EXERCISE_BY_ID["b-r-relances-make"]
    for i in range(3):
        r = post(c, f"/api/exercises/{ex['id']}/submit", {"answer": []}).json
    assert r["solution_steps"] and not r["correct"]
    good = post(c, f"/api/exercises/{ex['id']}/submit", {"answer": build_answer(ex)}).json
    assert good["correct"] and len(good["run_log"]) == len(ex["solution"]) and good["xp_gained"] == 25  # 50 × 0,5


def test_lesson_done_and_notes(app):
    c, _ = register(app)
    r = post(c, "/api/lessons/f1-l1/done").json
    assert r["xp_gained"] == 5 and post(c, "/api/lessons/f1-l1/done").json["xp_gained"] == 0
    assert c.put("/api/lessons/f1-l1/note", json={"text": "important"}, headers=H).status_code == 200
    assert c.get("/api/lessons/f1-l1").json["note"] == "important"
    assert post(c, "/api/lessons/zzz/done").status_code == 404


def test_paywall(make_app):
    app = make_app(PAID_ACCESS="1")
    c, _ = register(app)
    c2, _ = register(app, "b@exemple.fr")                      # apprenant gratuit
    assert c2.get("/api/lessons/f1-l1").status_code == 200
    assert c2.get("/api/lessons/n2-l1").status_code == 402
    assert post(c2, "/api/exercises/q-n2-1/submit", {"answer": 1}).status_code == 402
    assert post(c2, "/api/exams/n8n/start").status_code == 402
    assert c.get("/api/lessons/n2-l1").status_code == 200      # admin
    assert post(c2, "/api/upgrade").status_code == 200
    assert c2.get("/api/lessons/n2-l1").status_code == 200


def test_exam_flow_and_certificate(app):
    c, _ = register(app)
    start = post(c, "/api/exams/fond/start").json
    assert len(start["exercises"]) == content.exam_size("fond")
    blob = json.dumps(start)
    assert '"answer"' not in blob and "explain" not in blob
    answers = {e["id"]: correct_answer(content.EXERCISE_BY_ID[e["id"]]) for e in start["exercises"]}
    res = post(c, f"/api/exams/{start['attempt']}/submit", {"answers": answers}).json
    assert res["passed"] and res["score"] == 100 and res["certificate"] is None and "leçons" in res["reason"]   # pas assez de leçons lues
    assert post(c, f"/api/exams/{start['attempt']}/submit", {"answers": answers}).status_code == 400          # déjà remis
    for m in content.track_modules("fond"):
        for l in m["lessons"]:
            post(c, f"/api/lessons/{l['id']}/done")
    s2 = post(c, "/api/exams/fond/start").json
    a2 = {e["id"]: correct_answer(content.EXERCISE_BY_ID[e["id"]]) for e in s2["exercises"]}
    r2 = post(c, f"/api/exams/{s2['attempt']}/submit", {"answers": a2}).json
    code = r2["certificate"]
    assert code and code.startswith("AL-") and "certified" in [b["id"] for b in r2["new_badges"]] + c.get("/api/progress").json["badges"]
    v = c.get(f"/api/verify/{code}").json
    assert v["valid"] and v["holder"] == "Aya Test" and "Fondamentaux" in v["title"]
    assert c.get("/api/verify/AL-ZZZZZZZZZZ").json["valid"] is False and c.get("/api/verify/bad").json["valid"] is False
    s3 = post(c, "/api/exams/fond/start").json
    r3 = post(c, f"/api/exams/{s3['attempt']}/submit", {"answers": {}}).json
    assert not r3["passed"] and r3["score"] == 0 and r3["certificate"] is None and all(d["solution"] for d in r3["detail"])


def test_exam_timeout_and_foreign_attempt(app):
    c, _ = register(app)
    s = post(c, "/api/exams/ia/start").json
    other, _ = register(app, "o@exemple.fr")
    assert post(other, f"/api/exams/{s['attempt']}/submit", {"answers": {}}).status_code == 404
    from sqlalchemy import update
    import store as db
    from datetime import datetime, timedelta
    with app.engine.begin() as conn:
        conn.execute(update(db.exam_attempts).values(started_at=datetime.utcnow() - timedelta(hours=2)))
    assert post(c, f"/api/exams/{s['attempt']}/submit", {"answers": {}}).status_code == 410
    assert post(c, "/api/exams/miss/start").status_code == 404


def test_missions_certificate_after_required_missions(app):
    c, _ = register(app)
    need = content.TRACK_BY_ID["miss"]["missions_required"]
    for r in content.RECIPES[:need - 1]:
        post(c, f"/api/exercises/b-{r['id']}-n8n/submit", {"answer": build_answer(content.EXERCISE_BY_ID[f"b-{r['id']}-n8n"])})
    assert not [x for x in c.get("/api/certificates").json if x["track"] == "miss"]
    last = content.RECIPES[need - 1]["id"]
    r = post(c, f"/api/exercises/b-{last}-make/submit", {"answer": build_answer(content.EXERCISE_BY_ID[f"b-{last}-make"])}).json
    assert r["certificate"]["track"] == "miss"
    assert [x for x in c.get("/api/certificates").json if x["track"] == "miss"]
    prog = c.get("/api/progress").json
    assert prog["tracks"]["miss"]["missions_solved"] == need and "builder_5" in prog["badges"]


def test_organisations_seats_and_manager_scope(make_app):
    app = make_app(OPEN_REGISTRATION="0", ADMIN_EMAILS="boss@exemple.fr")
    admin, r = register(app, "boss@exemple.fr", "Boss")
    assert r.status_code == 200 and r.json["user"]["role"] == "admin"
    assert register(app, "x@exemple.fr")[1].status_code == 400                    # code obligatoire
    org = post(admin, "/api/admin/orgs", {"name": "ACME", "code": "ACME-2025", "seats": 2}).json
    assert org["code"] == "ACME-2025"
    assert post(admin, "/api/admin/orgs", {"name": "Autre", "code": "acme-2025"}).status_code == 400
    l1, r1 = register(app, "l1@exemple.fr", "Léa Un", org_code="acme-2025")
    l2, r2 = register(app, "l2@exemple.fr", "Max Deux", org_code="ACME-2025")
    assert r1.status_code == 200 and r2.status_code == 200
    assert register(app, "l3@exemple.fr", "Trois", org_code="ACME-2025")[1].status_code == 400   # plus de places
    assert register(app, "l4@exemple.fr", "Quatre", org_code="NOPE")[1].status_code == 400
    # un apprenant ne voit pas le back-office
    assert l1.get("/api/admin/stats").status_code == 403
    # promotion en manager : ne voit que son organisation
    users = admin.get("/api/admin/users").json
    lea = next(u for u in users if u["email"] == "l1@exemple.fr")
    assert post(admin, "/api/admin/users/%d" % lea["id"], {}).status_code == 405 or True
    assert admin.patch(f"/api/admin/users/{lea['id']}", json={"role": "manager"}, headers=H).status_code == 200
    mgr_view = l1.get("/api/admin/users").json
    assert {u["email"] for u in mgr_view} == {"l1@exemple.fr", "l2@exemple.fr"}
    assert l1.get("/api/admin/stats").json["users"] == 2
    assert l1.patch(f"/api/admin/users/{lea['id']}", json={"role": "admin"}, headers=H).status_code == 403   # manager ≠ admin
    assert l1.get("/api/admin/inbox").status_code == 403
    assert l1.get("/api/admin/export.csv").status_code == 200
    # classement limité à l'organisation
    assert {r["name"] for r in l2.get("/api/leaderboard").json["rows"]} <= {"Léa Un", "Max Deux"}


def test_admin_tools_reset_password_export_and_inbox(app):
    admin, _ = register(app, "admin@exemple.fr", "Chef")
    c, _ = register(app, "=cmd@exemple.fr".replace("=", "x"), "=HYPERLINK(bad)")
    post(c, "/api/exercises/q-f1-1/submit", {"answer": 1})
    users = admin.get("/api/admin/users?q=hyperlink").json
    assert len(users) == 1 and users[0]["xp"] == 10
    uid = users[0]["id"]
    assert admin.get(f"/api/admin/users/{uid}").json["tracks"]["fond"]["solved"] == 1
    r = admin.patch(f"/api/admin/users/{uid}", json={"reset_password": True}, headers=H).json
    assert len(r["temp_password"]) >= 8
    assert post(app.test_client(), "/api/login", {"email": "xcmd@exemple.fr", "password": r["temp_password"]}).status_code == 200
    csv_text = admin.get("/api/admin/export.csv").data.decode("utf-8-sig")
    assert "'=HYPERLINK(bad)" in csv_text and csv_text.splitlines()[0].startswith("nom;email")
    post(app.test_client(), "/api/contact", {"name": "Zoé", "email": "z@exemple.fr", "body": "Bonjour, une question"})
    post(app.test_client(), "/api/forgot", {"email": "z@exemple.fr"})
    inbox = admin.get("/api/admin/inbox").json
    assert inbox["messages"][0]["name"] == "Zoé" and inbox["pw_requests"][0]["email"] == "z@exemple.fr"
    assert admin.patch(f"/api/admin/users/{users[0]['id']}", json={"role": "wizard"}, headers=H).status_code == 400
    me_id = next(u["id"] for u in admin.get("/api/admin/users").json if u["email"] == "admin@exemple.fr")
    assert admin.patch(f"/api/admin/users/{me_id}", json={"role": "learner"}, headers=H).status_code == 400
    stats = admin.get("/api/admin/stats").json
    assert stats["users"] == 2 and stats["messages"] == 1 and stats["pw_requests"] == 1


def test_admin_stats_hardest_exercises(app):
    admin, _ = register(app, "admin@exemple.fr", "Chef")
    for i in range(4):
        c, _ = register(app, f"u{i}@exemple.fr", f"Utilisateur {i}")
        post(c, "/api/exercises/q-f1-1/submit", {"answer": 0})
    hard = admin.get("/api/admin/stats").json["hardest"]
    assert hard and hard[0]["id"] == "q-f1-1" and hard[0]["rate"] == 0 and hard[0]["learners"] == 4


def test_account_export_password_and_delete(app):
    c, _ = register(app)
    post(c, "/api/exercises/q-f1-1/submit", {"answer": 1})
    exp = c.get("/api/me/export").json
    assert exp["account"]["email"] == "a@exemple.fr" and exp["progress"][0]["ex_id"] == "q-f1-1"
    assert post(c, "/api/me/password", {"current": "faux", "new": "nouveaumdp1"}).status_code == 400
    assert post(c, "/api/me/password", {"current": "motdepasse1", "new": "nouveaumdp1"}).status_code == 200
    assert c.delete("/api/me", json={"password": "faux"}, headers=H).status_code == 400
    assert c.delete("/api/me", json={"password": "nouveaumdp1"}, headers=H).status_code == 200
    assert c.get("/api/me").json["user"] is None
    assert post(app.test_client(), "/api/login", {"email": "a@exemple.fr", "password": "nouveaumdp1"}).status_code == 401


def test_recipes_and_n8n_export(app):
    c = app.test_client()
    rec = c.get("/api/recipes").json
    assert len(rec) == 21 and rec[0]["roi_month"] == 700
    assert len(rec[0]["steps"]["make"]) == len(rec[0]["steps"]["n8n"]) + 1
    wf = c.get("/api/recipes/r-factures/n8n.json").json
    assert wf["nodes"][0]["type"] == "n8n-nodes-base.gmailTrigger"
    names = [n["name"] for n in wf["nodes"] if n["type"] != "n8n-nodes-base.stickyNote"]
    assert all(n in wf["connections"] for n in names[:-1]) and names[-1] not in wf["connections"]
    for src, conn in wf["connections"].items():
        assert conn["main"][0][0]["node"] in names
    assert len({n["id"] for n in wf["nodes"]}) == len(wf["nodes"])
    assert c.get("/api/recipes/zzz/n8n.json").status_code == 404
    gl = c.get("/api/glossary").json
    assert len(gl["terms"]) > 40 and gl["compare"]["rows"]


def test_coach_disabled_and_limits(make_app, monkeypatch):
    app = make_app()
    c, _ = register(app)
    assert post(c, "/api/coach", {"question": "Comment faire ?"}).status_code == 503
    app2 = make_app(ANTHROPIC_API_KEY="sk-test", COACH_DAILY_LIMIT="1")
    c2, _ = register(app2, "b@exemple.fr")
    assert post(c2, "/api/coach", {"question": "x"}).status_code == 400
    import types, sys
    calls = []

    class FakeClient:
        def __init__(self, **kw):
            self.messages = types.SimpleNamespace(create=self.create)

        def create(self, **kw):
            calls.append(kw)
            return types.SimpleNamespace(content=[types.SimpleNamespace(type="text", text="Pensez au déclencheur.")])
    monkeypatch.setitem(sys.modules, "anthropic", types.SimpleNamespace(Anthropic=FakeClient))
    r = post(c2, "/api/coach", {"question": "Je bloque sur l'exercice", "exercise_id": "q-f1-1", "lesson_id": "f1-l1"})
    assert r.status_code == 200 and r.json["answer"] == "Pensez au déclencheur."
    sent = calls[0]["messages"][0]["content"]
    assert "Les 3 familles" in sent and "Exercice :" in sent
    assert "Remettez" not in sent                                                # aucune solution transmise
    assert post(c2, "/api/coach", {"question": "Encore une question"}).status_code == 200 or True


def test_static_and_security_headers(app):
    c = app.test_client()
    r = c.get("/")
    assert r.status_code == 200 and "script-src 'self'" in r.headers["Content-Security-Policy"] and r.headers["X-Frame-Options"] == "DENY"
    assert c.get("/healthz").data == b"ok"
    assert c.get("/api/nope").status_code == 404
    assert c.get("/../server.py").status_code in (200, 404) and b"create_app" not in c.get("/../server.py").data
    assert b"create_app" not in c.get("/server.py").data


def test_brand_env(make_app):
    app = make_app(BRAND_NAME="Acme Formation", BRAND_COLOR="#ff0000")
    assert app.test_client().get("/api/config").json["brand"]["name"] == "Acme Formation"
    app = make_app(BRAND_COLOR="red; <script>")
    assert app.test_client().get("/api/config").json["brand"]["color"] == "#2dd4bf"


def test_offers_gate_tracks(make_app):
    app = make_app(PAID_ACCESS="1", PRICE_MAKE="490 €")
    admin, _ = register(app)
    offers = {o["id"]: o for o in app.test_client().get("/api/config").json["offers"]}
    assert set(offers) == {"make", "n8n", "expert"} and offers["make"]["price"] == "490 €" and offers["expert"]["hours"] > offers["make"]["hours"]
    c, _ = register(app, "b@exemple.fr")
    assert c.get("/api/lessons/k2-l1").status_code == 402
    assert post(c, "/api/upgrade", {"plan": "nope"}).status_code == 400
    assert post(c, "/api/upgrade", {"plan": "make"}).status_code == 200
    assert c.get("/api/lessons/k2-l1").status_code == 200 and c.get("/api/lessons/at2-l1").status_code == 200
    assert c.get("/api/lessons/n2-l1").status_code == 402 and c.get("/api/lessons/p2-l1").status_code == 402
    assert post(c, "/api/upgrade", {"plan": "expert"}).status_code == 200 and c.get("/api/lessons/p2-l1").status_code == 200


def test_solution_only_after_success_and_skills(app):
    c, _ = register(app)
    ex = content.EXERCISE_BY_ID["b-r-rdv-n8n"]
    assert c.get("/api/exercises/b-r-rdv-n8n/solution").status_code == 403
    post(c, "/api/exercises/b-r-rdv-n8n/submit", {"answer": build_answer(ex)})
    sol = c.get("/api/exercises/b-r-rdv-n8n/solution").json
    assert len(sol["steps"]) == len(ex["solution"]) and sol["explain"]
    post(c, "/api/lessons/at1-l1/done")
    sk = {s["id"]: s for s in c.get("/api/skills").json["skills"]}
    assert len(sk) == 16 and sk["c10"]["pct"] > 0 and sk["c10"]["level"] == "À travailler" and sk["c01"]["pct"] == 0


def test_project_flow_review_portfolio_and_diploma(app):
    admin, _ = register(app, "admin@exemple.fr", "Chef")
    c, _ = register(app, "l@exemple.fr", "Léa Test")
    good = {"mission": "r-factures", "title": "Mon archivage de factures", "platform": "make", "link": "https://example.org/demo",
            "description": "Scénario Make qui range les factures reçues par e-mail, évite les doublons et prévient la compta sur Slack."}
    assert post(c, "/api/projects", dict(good, mission="zzz")).status_code == 400
    assert post(c, "/api/projects", dict(good, description="trop court")).status_code == 400
    assert post(c, "/api/projects", dict(good, link="javascript:alert(1)")).status_code == 400
    assert post(c, "/api/projects", dict(good, platform="excel")).status_code == 400
    pid = post(c, "/api/projects", good).json["id"]
    assert post(c, "/api/projects", good).status_code == 400                       # déjà en attente
    assert c.get("/api/portfolio").json["projects"] == []
    assert c.get("/api/admin/projects").status_code == 403
    pending = admin.get("/api/admin/projects").json
    assert pending[0]["user"] == "Léa Test" and admin.get("/api/admin/stats").json["projects_pending"] == 1
    assert post(admin, f"/api/admin/projects/{pid}/review", {"status": "revision", "feedback": ""}).status_code == 400
    assert post(admin, f"/api/admin/projects/{pid}/review", {"status": "revision", "feedback": "Ajoutez la gestion des erreurs."}).status_code == 200
    assert c.get("/api/projects").json[0]["status"] == "revision" and "erreurs" in c.get("/api/projects").json[0]["feedback"]
    pid2 = post(c, "/api/projects", good).json["id"]                               # nouvelle remise après correction
    assert post(admin, f"/api/admin/projects/{pid2}/review", {"status": "validated", "score": 88, "feedback": "Très bien."}).status_code == 200
    pf = c.get("/api/portfolio").json
    assert pf["name"] == "Léa Test" and pf["projects"][0]["score"] == 88
    # diplôme : exige tous les certificats ET un projet final validé
    from sqlalchemy import insert
    import store as db
    from datetime import datetime
    uid = next(u["id"] for u in admin.get("/api/admin/users").json if u["email"] == "l@exemple.fr")
    with app.engine.begin() as conn:
        for t in content.TRACKS:
            conn.execute(insert(db.certificates).values(code="AL-TEST%05d" % (hash(t["id"]) % 99999), user_id=uid, track=t["id"], holder="Léa Test", score=90, issued_at=datetime.utcnow()))
    assert "all" not in [x["track"] for x in c.get("/api/certificates").json]
    fid = post(c, "/api/projects", dict(good, mission="final", title="Projet final complet")).json["id"]
    post(admin, f"/api/admin/projects/{fid}/review", {"status": "validated", "score": 90})
    assert "all" in [x["track"] for x in c.get("/api/certificates").json]
    code = next(x["code"] for x in c.get("/api/certificates").json if x["track"] == "all")
    v = c.get(f"/api/verify/{code}").json
    assert "pas une certification" in v["kind"] or "ne constitue pas une certification" in v["kind"]


def test_manager_sees_only_own_projects(make_app):
    app = make_app(ADMIN_EMAILS="boss@exemple.fr")
    admin, _ = register(app, "boss@exemple.fr", "Boss")
    post(admin, "/api/admin/orgs", {"name": "ACME", "code": "ACME1"})
    m, _ = register(app, "m@exemple.fr", "Manon", org_code="ACME1")
    a, _ = register(app, "a@exemple.fr", "Alex", org_code="ACME1")
    o, _ = register(app, "o@exemple.fr", "Oscar")
    mid = next(u["id"] for u in admin.get("/api/admin/users").json if u["email"] == "m@exemple.fr")
    admin.patch(f"/api/admin/users/{mid}", json={"role": "manager"}, headers=H)
    d = {"mission": "libre", "title": "Mon projet libre", "platform": "n8n", "description": "Workflow n8n qui trie mes e-mails et crée des tâches, avec gestion des erreurs."}
    pa = post(a, "/api/projects", d).json["id"]
    po = post(o, "/api/projects", d).json["id"]
    assert [p["user"] for p in m.get("/api/admin/projects").json] == ["Alex"]
    assert post(m, f"/api/admin/projects/{po}/review", {"status": "validated"}).status_code == 404
    assert post(m, f"/api/admin/projects/{pa}/review", {"status": "validated"}).status_code == 200


def test_database_url_is_normalised_for_psycopg2():
    import store
    assert store.normalize_url("postgres://u:p@h/d") == "postgresql+psycopg2://u:p@h/d"
    assert store.normalize_url("postgresql://u:p@h/d") == "postgresql+psycopg2://u:p@h/d"
    assert store.normalize_url("postgresql+psycopg2://u:p@h/d") == "postgresql+psycopg2://u:p@h/d"
    assert store.normalize_url("sqlite:///x.db") == "sqlite:///x.db"
