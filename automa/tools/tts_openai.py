"""Synthèse vocale OpenAI : python3 tools/tts_openai.py "<texte>" <sortie.mp3>
La clé n'est jamais lue ici : elle est enregistrée dans l'environnement (Network secrets, hôte api.openai.com) et injectée par le proxy.
Variables facultatives : OPENAI_TTS_MODEL (défaut gpt-4o-mini-tts), OPENAI_TTS_VOICE (défaut coral)."""
import os, sys, requests

text, out = sys.argv[1], sys.argv[2]
model = os.environ.get("OPENAI_TTS_MODEL", "gpt-4o-mini-tts")
body = {"model": model, "voice": os.environ.get("OPENAI_TTS_VOICE", "coral"), "input": text, "response_format": "mp3"}
if model.startswith("gpt-4o"):
    body["instructions"] = "Voix française claire et chaleureuse de formatrice, rythme posé, articulation nette, ton pédagogique."
verify = os.environ.get("REQUESTS_CA_BUNDLE") or "/root/.ccr/ca-bundle.crt"
r = requests.post("https://api.openai.com/v1/audio/speech", json=body, timeout=120, verify=verify,
                  headers={"Authorization": "Bearer sk-placeholder-injected-by-proxy"})
if r.status_code != 200:
    sys.exit(f"TTS {r.status_code}: {r.text[:300]}")
open(out, "wb").write(r.content)
