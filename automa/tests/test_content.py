import json

import content
import grading
from content import catalog


def test_content_is_valid():
    assert content.validate() == []


def test_sizes():
    assert [t["id"] for t in content.TRACKS] == ["fond", "make", "airtable", "n8n", "ia", "miss", "pro"]
    assert len(content.RECIPES) == 21
    assert sum(1 for e in content.EXERCISE_BY_ID.values() if e["type"] == "build") == 42
    assert len(content.EXERCISE_BY_ID) >= 240
    assert all(l["objectives"] and l["prereq"] for m in content.MODULES for l in m["lessons"])
    assert 15 <= content.TRACK_BY_ID["miss"]["missions_required"] <= len(content.RECIPES)


def test_every_build_solution_validates_and_wrong_order_fails():
    for ex in content.EXERCISE_BY_ID.values():
        if ex["type"] != "build":
            continue
        sol = [{"node": s["node"][0], "cfg": {k: v[0] for k, v in s["cfg"].items()}} for s in ex["solution"]]
        r = grading.grade(ex, sol)
        assert r["correct"] and len(r["run_log"]) == len(sol)
        assert not grading.grade(ex, list(reversed(sol)))["correct"], ex["id"]
        assert not grading.grade(ex, sol[:-1])["correct"]
        assert not grading.grade(ex, sol + [sol[0]])["correct"]
        assert not grading.grade(ex, [])["correct"]


def test_build_feedback_and_partial_score():
    ex = content.EXERCISE_BY_ID["b-r-factures-n8n"]
    sol = [{"node": s["node"][0], "cfg": {k: v[0] for k, v in s["cfg"].items()}} for s in ex["solution"]]
    bad = [dict(s) for s in sol]
    bad[0] = {"node": "trigger_email", "cfg": {"filter": "Tous les e-mails", "attachments": "Télécharger"}}
    r = grading.grade(ex, bad)
    assert not r["correct"] and r["feedback"][0]["status"] == "bad_cfg" and r["feedback"][0]["fields"] == ["filter"]
    assert 0 < r["score"] < 1
    bad[1] = {"node": "slack_post", "cfg": {}}
    assert grading.grade(ex, bad)["feedback"][1]["status"] == "wrong_node"


def test_swappable_steps_accept_both_orders():
    ex = content.EXERCISE_BY_ID["b-r-factures-n8n"]
    sol = [{"node": s["node"][0], "cfg": {k: v[0] for k, v in s["cfg"].items()}} for s in ex["solution"]]
    names = [s["node"] for s in sol]
    i, j = names.index("drive_upload"), names.index("sheet_append")
    sol[i], sol[j] = sol[j], sol[i]
    assert grading.grade(ex, sol)["correct"]


def test_make_has_iterator_n8n_does_not():
    n = content.EXERCISE_BY_ID["b-r-factures-n8n"]
    m = content.EXERCISE_BY_ID["b-r-factures-make"]
    assert len(m["solution"]) == len(n["solution"]) + 1
    assert "iterator" in m["palette"] and "iterator" not in n["palette"]
    assert "merge_join" not in m["palette"] and "code" not in m["palette"]


def test_expression_normalisation():
    ex = content.EXERCISE_BY_ID["q-n2-7"]
    assert grading.grade(ex, '{{$json.montant>1000?"Validation":"Auto"}}')["correct"]
    assert grading.grade(ex, "{{ $json.montant > 1000 ? 'Validation' : 'Auto' }}")["correct"]
    assert grading.grade(ex, '$json.montant > 1000 ? "Validation" : "Auto"')["correct"]
    assert not grading.grade(ex, '{{ $json.montant > 100 ? "Validation" : "Auto" }}')["correct"]
    assert not grading.grade(ex, '{{ $json.montant > 1000 ? "validation" : "Auto" }}')["correct"]
    assert not grading.grade(ex, "")["correct"]
    mk = content.EXERCISE_BY_ID["q-k2-2"]
    assert grading.grade(mk, '{{if(1.montant > 1000, "Validation", "Auto")}}')["correct"]  # virgules tolérées
    assert grading.grade(mk, "{{ if( 1.montant>1000 ; 'Validation' ; 'Auto' ) }}")["correct"]


def test_simple_graders():
    q = content.EXERCISE_BY_ID["q-f1-1"]
    assert grading.grade(q, 1)["correct"] and not grading.grade(q, 0)["correct"] and not grading.grade(q, "x")["correct"]
    multi = content.EXERCISE_BY_ID["q-f2-4"]
    assert grading.grade(multi, [0, 1, 3])["correct"] and not grading.grade(multi, [0, 1])["correct"]
    o = content.EXERCISE_BY_ID["q-f1-5"]
    assert grading.grade(o, o["items"])["correct"]
    swapped = o["items"][::-1]
    assert not grading.grade(o, swapped)["correct"]
    m = content.EXERCISE_BY_ID["q-f1-3"]
    assert grading.grade(m, {l: r for l, r in m["pairs"]})["correct"]
    assert grading.grade(m, {})["score"] == 0
    d = content.EXERCISE_BY_ID["q-n4-5"]
    assert grading.grade(d, {"step": 3, "fix": 1})["correct"]
    assert grading.grade(d, {"step": 3, "fix": 0})["score"] == 0.5
    f = content.EXERCISE_BY_ID["q-f1-11"]
    assert grading.grade(f, [1, 0, 0])["correct"]
    t = content.EXERCISE_BY_ID["q-f1-4"]
    assert grading.grade(t, False)["correct"] and not grading.grade(t, "false")["correct"]


def test_public_exercises_never_leak_solutions():
    secret_keys = {"answer", "accept", "solution", "explain", "bug_step", "fix_answer", "pairs", "hint", "log"}
    for ex in content.EXERCISE_BY_ID.values():
        pub = content.public_exercise(ex)
        assert not (secret_keys & set(pub)), (ex["id"], secret_keys & set(pub))
        text = json.dumps(pub, ensure_ascii=False)
        if ex["type"] == "build":
            assert "log" not in text and "Facture non déjà" not in text.split('"palette"')[0]
        if ex["type"] == "expr":
            assert ex["accept"][0] not in text
        if ex["type"] == "order":
            assert pub["items"] != ex["items"]


def test_catalog_integrity():
    for k, n in catalog.NODES.items():
        assert set(n["name"]) == set(catalog.PLATFORMS), k
        assert n["only"], k
        for f in n["fields"].values():
            assert len(f["options"]) >= 2
    for p in catalog.PLATFORMS:
        assert "trigger_schedule" in catalog.available(p)


def test_exam_pools():
    for t in content.TRACKS:
        if t["exam"]:
            assert content.exam_size(t["id"]) >= 5
            assert len(content.exam_pool(t["id"])) >= content.exam_size(t["id"])
    assert content.exam_pool("miss") == []


def test_airtable_formulas_and_skills_cover_all_modules():
    ex = content.EXERCISE_BY_ID["q-at-14"]
    assert grading.grade(ex, 'IF({Montant}>1000,"Validation","Auto")')["correct"]
    assert grading.grade(ex, "IF({Montant} > 1000, 'Validation', 'Auto')")["correct"]
    assert not grading.grade(ex, 'IF({Montant} > 1000, "Auto", "Validation")')["correct"]
    from content.skills import SKILLS
    covered = {m for _, _, _, mods in SKILLS for m in mods}
    assert covered == {m["id"] for m in content.MODULES}


def test_big_missions_are_buildable_on_both_platforms():
    for rid in ("r-systeme-complet", "r-crm-relances", "r-formation"):
        for p in ("n8n", "make"):
            ex = content.EXERCISE_BY_ID[f"b-{rid}-{p}"]
            assert 7 <= len(ex["solution"]) <= 14


def test_lesson_videos_exist_and_have_transcripts():
    import os
    root = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "static")
    n_explainers = 0
    for m in content.MODULES:
        for l in m["lessons"]:
            theory = not l["id"].startswith("x-")
            kinds = [v["kind"] for v in l["videos"]]
            assert ("explainer" in kinds) == theory, l["id"]
            n_explainers += theory
            for v in l["videos"]:
                assert os.path.getsize(root + v["src"]) > 50_000, v["src"]
                assert len(open(root + v["transcript"], encoding="utf-8").read()) > 80, v["transcript"]
                if v["kind"] == "explainer":
                    assert open(root + v["captions"], encoding="utf-8").read().startswith("WEBVTT"), v["captions"]
    assert n_explainers == 59


def test_palettes_have_no_duplicate_bricks():
    for ex in content.EXERCISE_BY_ID.values():
        if ex["type"] == "build":
            assert len(ex["palette"]) == len(set(ex["palette"])), ex["id"]


def test_images_referenced_in_lessons_exist():
    import os
    import re
    root = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "static")
    found = 0
    for m in content.MODULES:
        for l in m["lessons"]:
            for src in re.findall(r"!\[[^\]]*\]\((/img/[^)\s]+)\)", l["body"]):
                assert os.path.getsize(root + src) > 1000, src
                found += 1
    assert found >= 1
