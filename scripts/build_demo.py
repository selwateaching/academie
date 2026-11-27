"""
Construit dist/demo.html : la plateforme en un seul fichier, connexion et
paiements simulés, contenu intégré. Pratique pour montrer le site sans serveur.
Usage : python scripts/build_demo.py
"""
import json, pathlib

root = pathlib.Path(__file__).parents[1]
html = (root / "static" / "index.html").read_text("utf-8")
data = json.loads((root / "content" / "courses.json").read_text("utf-8"))
payload = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
html = html.replace('<script src="/config.js"></script>\n', "")
html = html.replace("<!--DEMO_DATA-->", f"<script>window.DEMO_DATA={payload};</script>")
out = root / "dist" / "demo.html"
out.parent.mkdir(exist_ok=True)
out.write_text(html, "utf-8")
print("Démo écrite :", out)
