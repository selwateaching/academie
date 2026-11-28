"""Vidéos de leçons : enregistrements d'écran du simulateur AutomaLab, sous-titrés, sans voix.
Fabriquées par tools/make_videos.js ; les fichiers sont dans static/videos/ (le test vérifie leur présence)."""
VIDEOS = {
    "f1-l1": ("v01-visite-plateforme", "Visite de la plateforme"),
    "x-r-archivage": ("v02-premier-scenario-n8n", "Votre premier scénario sur n8n"),
    "x-r-relances": ("v03-meme-projet-sur-make", "Le même type de projet sur Make"),
    "x-r-crm-relances": ("v04-eviter-les-doublons", "Éviter les doublons"),
    "x-r-tri-support": ("v05-router-et-route-par-defaut", "Router et route par défaut"),
    "x-r-conges": ("v06-validation-humaine", "Mettre un humain dans la boucle"),
    "x-r-assistant-ia": ("v07-assistant-ia-prudent", "Un assistant IA prudent"),
    "x-r-systeme-complet": ("v08-systeme-complet", "Le système complet"),
    "n2-l2": ("v09-ecrire-une-expression", "Écrire une expression n8n"),
    "at2-l1": ("v10-formule-airtable", "Écrire une formule Airtable"),
}


def video_for(lesson_id, title=""):
    """Liste des vidéos d'une leçon : explication animée (leçons théoriques) puis démonstration du simulateur."""
    out = []
    if not lesson_id.startswith("x-"):
        out.append({"kind": "explainer", "src": f"/videos/e-{lesson_id}.mp4", "captions": f"/videos/e-{lesson_id}.vtt",
                    "transcript": f"/videos/e-{lesson_id}.txt", "title": "Explication : " + title})
    v = VIDEOS.get(lesson_id)
    if v:
        out.append({"kind": "demo", "src": f"/videos/{v[0]}.mp4", "captions": None, "transcript": f"/videos/{v[0]}.txt", "title": v[1]})
    return out
