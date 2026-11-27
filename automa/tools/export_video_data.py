"""Exporte les données nécessaires à l'enregistrement des vidéos (étapes des scénarios) vers un JSON."""
import json, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import content
from content import catalog

out = {}
for e in content.EXERCISE_BY_ID.values():
    if e["type"] == "build":
        out[e["id"]] = {"platform": e["platform"], "title": e["title"], "steps": [
            {"node": s["node"][0], "name": catalog.NODES[s["node"][0]]["name"][e["platform"]], "label": s["label"],
             "cfg": {k: {"label": catalog.NODES[s["node"][0]]["fields"][k]["label"], "value": v[0]} for k, v in s["cfg"].items()}} for s in e["solution"]]}
json.dump(out, open(sys.argv[1], "w"), ensure_ascii=False)
print(len(out), "scénarios exportés")
