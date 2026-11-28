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
