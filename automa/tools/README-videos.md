# Vidéos de formation — état et reprise

## Déjà fait
- 10 démonstrations du simulateur (`make_videos.js`) → `static/videos/v*.mp4` (sous-titres incrustés, sans voix).
- Moteur de vidéos d'explication animées (`make_explainers.js`) : diapositives qui se construisent, sous-titres `.vtt`, voix facultative.
- Adaptateur de voix OpenAI (`tts_openai.py`) : **la clé n'est pas dans le dépôt**, elle doit être dans l'environnement
  (Network secrets : hôte `api.openai.com`, type Bearer). Il faut aussi `api.openai.com` dans les hôtes autorisés si la liste existe.

## Reprise (nouvelle session)
1. Vérifier la voix : `python3 tools/tts_openai.py "Bonjour, ceci est un test." /tmp/t.mp3` (doit créer un mp3).
2. Scripts des leçons : `tools/explainers/scripts-*.js` (49 leçons théoriques visées).
3. Rendu muet : `node tools/make_explainers.js static/videos` ; avec voix : ajouter `--voice`.
4. Les vidéos d'explication s'appellent `e-<id-leçon>.mp4/.vtt/.txt` ; les brancher dans `content/videos.py` puis `pytest`.

## Mise à jour : vidéos plus concrètes (retour d'un apprenant)
- Nouveaux types de scènes dans `make_explainers.js` : `ui` (schéma d'écran simplifié, éléments numérotés qui apparaissent au fil des étapes) et `shot` (capture réelle annotée, repères qui s'allument un à un).
- Captures réelles : `tools/screens/*.png` (recadrées, **valeurs personnelles floutées avant ajout**). Jamais de clé, de mot de passe ou d'adresse personnelle visibles.
- Première leçon refaite : `f1-l3` (clés API). Sa vidéo est **sans voix** pour l'instant : la clé OpenAI a été invalidée (« token_invalidated »).
  Pour remettre la voix : créer une nouvelle clé, la ranger dans l'environnement (Network secrets, hôte `api.openai.com`), ouvrir une nouvelle session,
  puis `node tools/make_explainers.js static/videos --voice f1-l3` (et idéalement toutes les leçons).
- À refaire dans le même esprit (concret, avec captures) : `f1-l2` (API, webhook, JSON), `at3-l2` (jeton Airtable), `a2-l1` (clé d'IA), `n3-l2` (webhook, HTTP), `k3-l2` (webhook Make), `n4-l3` (sécurité).
  Captures réelles utiles à fournir : page « API keys » d'OpenAI, création d'un jeton Airtable, fenêtre de connexion de Make, fenêtre « Credentials » de n8n, module Webhook de Make.
