"""
Envoie le contenu de content/courses.json dans Supabase (tables levels + lessons).
Usage :  python scripts/seed.py
À relancer après chaque modification de content/courses.py
(lancez d'abord  python content/courses.py).

ATTENTION : les video_url déjà saisies dans Supabase sont conservées
si le JSON a une video_url vide.
"""
import json, os, pathlib, sys
import requests
from dotenv import load_dotenv

load_dotenv()
URL = os.environ.get("SUPABASE_URL", "").rstrip("/")
KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
if not (URL and KEY):
    sys.exit("Renseignez SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY dans .env")

H = {"apikey": KEY, "Authorization": f"Bearer {KEY}", "Content-Type": "application/json",
     "Prefer": "resolution=merge-duplicates"}
data = json.loads((pathlib.Path(__file__).parents[1] / "content" / "courses.json").read_text("utf-8"))

levels = [{k: l[k] for k in ("id", "position", "title", "subtitle", "pitch", "price_eur")} for l in data["levels"]]
r = requests.post(f"{URL}/rest/v1/levels?on_conflict=id", headers=H, json=levels, timeout=15)
r.raise_for_status()

existing = requests.get(f"{URL}/rest/v1/lessons?select=id,video_url", headers=H, timeout=15).json()
videos = {e["id"]: e["video_url"] for e in existing if e.get("video_url")}
lessons = []
for l in data["lessons"]:
    row = dict(l)
    if not row["video_url"] and l["id"] in videos:
        row["video_url"] = videos[l["id"]]
    lessons.append(row)
r = requests.post(f"{URL}/rest/v1/lessons?on_conflict=id", headers=H, json=lessons, timeout=30)
r.raise_for_status()
print(f"OK : {len(levels)} paliers, {len(lessons)} leçons synchronisés.")
