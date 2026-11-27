"""
Base de connaissances de l'assistant intégré (chatbot) de l'Académie SaaS.
Erreurs fréquentes + solutions, et questions que se posent les élèves.

Ajouter une entrée :  E("categorie", "Question", "mots-clés, messages d'erreur", '''Réponse''')
  - mots-clés : séparés par des virgules ; mettez-y les messages d'erreur exacts
    (ex. "ModuleNotFoundError") : ils pèsent lourd dans la recherche.
  - réponse : texte simple. `code court` entre accents graves,
    blocs de code entre ``` (trois accents graves).
Puis :  python content/courses.py   (régénère courses.json, qui inclut l'assistant)
"""

CATEGORIES = [
    ("cours", "Suivre les cours"), ("plateforme", "Compte et accès"),
    ("html", "HTML et CSS"), ("js", "JavaScript"), ("python", "Python"),
    ("pip", "Installation et pip"), ("git", "Git et GitHub"), ("flask", "Flask et API"),
    ("supabase", "Supabase"), ("cles", "Clés API et .env"), ("stripe", "Stripe et paiements"),
    ("render", "Render et mise en ligne"), ("netlify", "Netlify et Vercel"), ("aws", "AWS"),
    ("docker", "Docker"), ("emails", "E-mails automatiques"), ("ia", "IA et suivi"),
]

KB = []


def E(cat, q, k, a):
    KB.append({"id": f"{cat}-{len(KB) + 1}", "cat": cat, "q": q, "k": k, "a": a.strip("\n")})


# ─────────────────────────── SUIVRE LES COURS ───────────────────────────
E("cours", "Par où commencer si je n'ai jamais codé ?", "débuter, commencer, zéro, jamais codé, novice, ordre, par où",
'''Commencez par le palier Débutant, dans l'ordre :
1. « C'est quoi une application SaaS ? » pour la vue d'ensemble.
2. Installez vos outils (leçon « Installer son atelier ») avant d'écrire du code.
3. Puis HTML, CSS et Python.
Faites chaque exercice avant de passer à la suite : c'est en tapant le code soi-même qu'on apprend.''')

E("cours", "Combien de temps par jour faut-il pratiquer ?", "temps, combien, rythme, par jour, semaine, durée, planning",
'''30 minutes par jour valent mieux que 4 heures le dimanche. Le bon rythme :
• 1 leçon (vidéo + code) par séance ;
• l'exercice le lendemain, sans regarder la solution ;
• 1 jour par semaine pour refaire ce qui a coincé.
Comptez 4 à 6 semaines pour tout le parcours.''')

E("cours", "Je ne comprends pas une leçon, que faire ?", "comprends pas, perdu, difficile, bloqué, trop dur, compliqué",
'''C'est normal, tout le monde passe par là.
1. Revoyez la vidéo en activant la voix 🔊 et lisez la transcription sous la vidéo.
2. Copiez le code de la leçon, lancez-le tel quel, puis modifiez UNE seule chose à la fois.
3. Posez-moi la question avec le message d'erreur exact.
4. Revenez à la leçon précédente : souvent, il manque une notion de base.''')

E("cours", "Faut-il apprendre le code par cœur ?", "par coeur, mémoriser, retenir, apprendre syntaxe",
'''Non. Les développeurs pros cherchent la syntaxe tous les jours. Ce qu'il faut retenir, c'est la logique : « une route reçoit une requête », « une boucle répète », « le serveur vérifie avant de répondre ». La syntaxe vient toute seule à force de pratiquer.''')

E("cours", "Comment faire les exercices ?", "exercice, faire exercice, solution, corrigé, correction",
'''1. Créez un dossier par leçon (ex. `exercices/lecon-04`).
2. Repartez du code de la leçon (bouton Copier).
3. Faites l'exercice en petites étapes, en testant après chaque ligne.
4. Si vous bloquez plus de 20 minutes, demandez-moi en décrivant ce que vous avez essayé.''')

E("cours", "Quel ordinateur faut-il pour suivre la formation ?", "ordinateur, pc, mac, windows, linux, chromebook, matériel, tablette",
'''N'importe quel ordinateur récent (Windows 10+, macOS ou Linux) avec 8 Go de RAM suffit. Une tablette ou un téléphone permet de regarder les vidéos, mais pas de coder confortablement. Tout le reste est gratuit : VS Code, Python, Git, et les plans gratuits de GitHub, Supabase, Stripe (mode test) et Render.''')

E("cours", "Est-ce que la formation coûte d'autres abonnements ?", "coût, payer, abonnement, gratuit, frais, prix outils",
'''Pour apprendre : non, tout est gratuit (VS Code, Python, GitHub, Supabase gratuit, Stripe en mode test, Render gratuit).
Pour vendre en vrai : comptez environ 7 $/mois pour Render (plan Starter, sans mise en veille), un nom de domaine (~10 €/an), et la commission Stripe sur chaque vente.''')

E("cours", "Comment marquer une leçon comme terminée ?", "terminée, progression, cocher, marquer, valider leçon",
'''Sous la vidéo et l'exercice, cliquez sur « Marquer comme terminée ». Il faut être connecté. Votre progression s'affiche dans le parcours et dans « Mon espace ». Pour annuler, recliquez sur le même bouton.''')

E("cours", "Comment fonctionne le lecteur vidéo ?", "vidéo, lecteur, voix, son, narration, scène, pause, avancer",
'''• ▶ / ❚❚ : lecture et pause.
• ‹ et › : scène précédente ou suivante.
• 🔊 Voix : narration vocale (selon votre navigateur ; sur iPhone, montez le volume et désactivez le mode silencieux).
• La transcription complète est sous la vidéo, dans « Transcription de la vidéo ».''')

E("cours", "La voix de la vidéo ne fonctionne pas", "voix marche pas, pas de son, narration muette, son coupé, audio",
'''1. Vérifiez le volume et, sur iPhone, le bouton silencieux sur le côté.
2. Vérifiez que le bouton 🔊 Voix est turquoise (activé). S'il est gris, appuyez dessus.
3. Essayez Chrome ou Safari à jour : certains navigateurs n'ont pas de voix française installée.
La transcription sous la vidéo reprend mot pour mot la narration.''')

E("cours", "Quel est le projet final de la formation ?", "projet final, fil rouge, projet, portfolio, à la fin",
'''Le projet fil rouge est cette plateforme elle-même : site de cours avec comptes, paiements Stripe, base Supabase et mise en ligne sur Render. À la fin du palier Expert, vous savez la modifier et la déployer, puis réutiliser son architecture pour votre propre SaaS.''')

# ─────────────────────────── COMPTE ET ACCÈS ────────────────────────────
E("plateforme", "J'ai payé mais mes leçons sont toujours verrouillées", "payé, verrouillé, pas accès, cadenas, achat pas pris en compte, débloqué",
'''1. Attendez une minute, puis rechargez la page : Stripe confirme le paiement à notre serveur en quelques secondes.
2. Vérifiez que vous êtes connecté avec la MÊME adresse e-mail que celle du paiement.
3. Déconnectez-vous et reconnectez-vous.
4. Toujours bloqué ? Écrivez au support avec l'e-mail du reçu Stripe : l'accès sera ouvert à la main.''')

E("plateforme", "Je n'ai pas reçu l'e-mail de confirmation ou le lien de connexion", "email pas reçu, mail confirmation, lien magique, spam, lien connexion",
'''1. Regardez dans les spams et l'onglet « Promotions ».
2. Attendez 2 minutes, puis redemandez un lien (un seul à la fois).
3. Vérifiez l'orthographe de votre adresse.
4. Le lien n'est valable qu'une fois et pendant 1 heure : utilisez le plus récent.''')

E("plateforme", "J'ai oublié mon mot de passe", "mot de passe oublié, réinitialiser, reset, connexion impossible",
'''Sur la page de connexion, saisissez votre e-mail et cliquez sur « Recevoir un lien par e-mail ». Vous serez connecté sans mot de passe. Vous pourrez ensuite en choisir un nouveau.''')

E("plateforme", "« E-mail ou mot de passe incorrect »", "invalid login credentials, mot de passe incorrect, identifiants",
'''• Vérifiez les majuscules et la langue du clavier.
• Si vous venez de créer le compte, confirmez d'abord votre e-mail (lien reçu).
• Sinon, utilisez « Recevoir un lien par e-mail » pour vous connecter sans mot de passe.''')

E("plateforme", "Puis-je regarder sur plusieurs appareils ?", "plusieurs appareils, téléphone et ordinateur, tablette, partager compte",
'''Oui : connectez-vous avec le même e-mail sur votre téléphone, votre tablette et votre ordinateur. Votre progression est synchronisée. Le compte est personnel et ne doit pas être partagé.''')

E("plateforme", "Quelle différence entre un palier et le Pack complet ?", "pack, différence, palier, lequel acheter, choisir offre",
'''Chaque palier débloque toutes ses leçons. Le Pack complet débloque les 4 paliers pour moins cher que de les acheter séparément. Si vous partez de zéro et visez le lancement d'un SaaS, le Pack est le plus avantageux.''')

E("plateforme", "Le paiement est-il sécurisé ?", "paiement sécurisé, carte bancaire, stripe sûr, confiance, apple pay",
'''Oui. Le paiement se fait sur une page Stripe, l'un des leaders mondiaux du paiement en ligne. Vos numéros de carte ne passent jamais par notre site. Carte, Apple Pay et Google Pay sont acceptés, et vous recevez un reçu par e-mail.''')

E("plateforme", "Comment supprimer mon compte ?", "supprimer compte, rgpd, données personnelles, effacer",
'''Écrivez au support depuis l'adresse de votre compte en demandant la suppression. Votre compte, votre progression et vos données personnelles seront effacés. Les factures sont conservées pour des raisons légales.''')

# ─────────────────────────────── HTML / CSS ─────────────────────────────
E("html", "Ma page HTML s'affiche en texte brut ou avec les balises visibles", "balises visibles, texte brut, html s'affiche pas, code apparait",
'''Le fichier n'est pas reconnu comme HTML.
• Il doit se terminer par `.html` et non `.html.txt` (sous Windows, affichez les extensions dans l'explorateur).
• Ouvrez-le avec le navigateur (double-clic), pas avec un éditeur de texte.
• Vérifiez la première ligne : `<!DOCTYPE html>`.''')

E("html", "Mon CSS ne s'applique pas", "css marche pas, style pas appliqué, css ne fonctionne pas, link css",
'''Dans 9 cas sur 10, c'est le lien vers le fichier :
```
<link rel="stylesheet" href="style.css">
```
• Ce lien doit être dans `<head>`.
• Le chemin doit être exact : même dossier, même orthographe, majuscules comprises.
• Videz le cache : Ctrl+Shift+R (Cmd+Shift+R sur Mac).
• Ouvrez la console (F12) : un fichier introuvable apparaît en rouge (404).''')

E("html", "Les accents s'affichent mal (Ã© au lieu de é)", "accents, Ã©, caractères bizarres, encodage, utf-8",
'''Ajoutez en tout début de `<head>` :
```
<meta charset="utf-8">
```
et enregistrez le fichier en UTF-8 (dans VS Code, en bas à droite, l'encodage doit être « UTF-8 »).''')

E("html", "Mon image ne s'affiche pas", "image s'affiche pas, img, photo absente, src image",
'''• Vérifiez le chemin dans `src` : `images/logo.png` veut dire « un dossier images à côté du fichier HTML ».
• Respectez les majuscules : `Logo.PNG` ≠ `logo.png` (en ligne, c'est sensible à la casse).
• Ouvrez la console (F12) : un 404 indique un mauvais chemin.
• Ajoutez toujours un `alt="description"`.''')

E("html", "Ma page n'est pas adaptée au téléphone (tout est minuscule)", "responsive, mobile, minuscule, zoom téléphone, viewport",
'''Il manque la balise viewport dans `<head>` :
```
<meta name="viewport" content="width=device-width, initial-scale=1">
```
Puis utilisez des media queries pour adapter la mise en page sous 600 px.''')

E("html", "Comment centrer un élément en CSS ?", "centrer, center, milieu, aligner, flexbox centrer",
'''La méthode la plus simple, avec Flexbox sur le parent :
```
.parent {
  display: flex;
  justify-content: center;  /* horizontal */
  align-items: center;      /* vertical */
  min-height: 100vh;
}
```
Pour un texte seul : `text-align: center;`.''')

E("html", "Il y a un espace blanc ou un défilement horizontal sur mobile", "défilement horizontal, scroll horizontal, déborde, espace blanc droite",
'''Un élément est plus large que l'écran.
• Ajoutez `* { box-sizing: border-box; }` et `img { max-width: 100%; }`.
• Cherchez les `width` fixes en px (ex. `width: 800px`) et remplacez-les par `max-width`.
• Pour trouver le coupable dans la console : `[...document.querySelectorAll('*')].filter(e => e.scrollWidth > innerWidth)`.''')

E("html", "Live Server ne recharge pas ma page", "live server, recharge pas, go live, extension vs code",
'''• Cliquez sur « Go Live » en bas à droite de VS Code.
• Ouvrez le DOSSIER du projet dans VS Code (Fichier > Ouvrir le dossier), pas un fichier seul.
• Enregistrez avec Ctrl+S : Live Server recharge à chaque sauvegarde.''')

# ─────────────────────────────── JAVASCRIPT ─────────────────────────────
E("js", "« Cannot read properties of null »", "cannot read properties of null, null, addEventListener of null, querySelector null",
'''JavaScript ne trouve pas l'élément HTML.
1. Vérifiez le sélecteur : `#id` pour un id, `.classe` pour une classe.
2. Le script s'exécute peut-être avant que la page soit chargée. Mettez votre `<script>` juste avant `</body>`, ou ajoutez `defer` :
```
<script src="app.js" defer></script>
```''')

E("js", "« Cannot read properties of undefined »", "cannot read properties of undefined, undefined, is not defined",
'''Vous lisez une propriété sur quelque chose qui n'existe pas, par exemple `data.user.email` alors que `data.user` est vide.
• Faites un `console.log(data)` pour voir la vraie forme des données.
• Protégez-vous avec l'opérateur optionnel : `data.user?.email`.''')

E("js", "« x is not defined » (ReferenceError)", "referenceerror, is not defined, variable non définie",
'''La variable ou la fonction n'existe pas à cet endroit.
• Faute de frappe ? JavaScript distingue majuscules et minuscules (`userName` ≠ `username`).
• Variable déclarée dans un autre bloc `{ }` ou une autre fonction ?
• Bibliothèque pas chargée ? Vérifiez que son `<script>` est AVANT le vôtre.''')

E("js", "Erreur CORS : « blocked by CORS policy »", "cors, blocked by cors policy, access-control-allow-origin, cross-origin",
'''Le navigateur bloque un appel vers un autre domaine qui ne l'autorise pas.
• Meilleure solution : servir le front ET l'API depuis le même serveur Flask (comme cette plateforme), donc pas de CORS.
• Sinon, autorisez votre domaine côté Flask :
```
pip install flask-cors
from flask_cors import CORS
CORS(app, origins=["https://mon-site.com"])
```
N'ouvrez jamais `origins="*"` sur une API qui utilise des cookies ou des jetons.''')

E("js", "fetch me renvoie « Unexpected token < in JSON »", "unexpected token, json, < in json, syntaxerror json, not valid json",
'''Le serveur a renvoyé une page HTML (souvent une erreur 404 ou 500) au lieu de JSON.
• Vérifiez l'adresse appelée (faute dans `/api/...` ?).
• Vérifiez `rep.ok` avant `rep.json()` :
```
const rep = await fetch("/api/catalog");
if (!rep.ok) throw new Error("Erreur " + rep.status);
const data = await rep.json();
```
• Regardez les logs Flask : l'erreur Python exacte y est.''')

E("js", "« await is only valid in async functions »", "await is only valid, async, await erreur",
'''`await` doit être dans une fonction marquée `async` :
```
async function charger() {
  const rep = await fetch("/api/catalog");
}
bouton.addEventListener("click", async () => { await charger(); });
```''')

E("js", "Comment voir les erreurs JavaScript ?", "console, f12, voir erreurs, outils développeur, debug javascript",
'''Ouvrez les outils de développement : F12 (ou Cmd+Option+I sur Mac), puis l'onglet Console. Les erreurs sont en rouge, avec le fichier et la ligne. L'onglet Réseau (Network) montre chaque appel au serveur avec son code (200, 404, 500…). Sur téléphone, testez plutôt sur ordinateur en mode mobile (icône téléphone dans F12).''')

# ──────────────────────────────── PYTHON ────────────────────────────────
E("python", "« IndentationError » ou « expected an indented block »", "indentationerror, expected an indented block, unexpected indent, unindent",
'''Python utilise le décalage (4 espaces) pour savoir ce qui est « dans » un if, une boucle ou une fonction.
```
if a_paye:
    print("Bienvenue")   # 4 espaces
```
• Ne mélangez jamais tabulations et espaces : dans VS Code, en bas à droite, choisissez « Espaces : 4 ».
• Après chaque ligne finissant par `:`, la suivante doit être décalée.''')

E("python", "« SyntaxError: invalid syntax »", "syntaxerror, invalid syntax, syntaxe invalide",
'''Python ne comprend pas une ligne. Regardez la ligne indiquée ET la précédente :
• il manque `:` à la fin d'un `if`, `for`, `def`, `while` ;
• une parenthèse, un crochet ou des guillemets ne sont pas fermés ;
• vous avez écrit `=` (affecter) au lieu de `==` (comparer) dans un `if`.''')

E("python", "« NameError: name '...' is not defined »", "nameerror, is not defined, name not defined",
'''La variable ou la fonction n'existe pas encore à cet endroit.
• Faute de frappe ou majuscule (`Prix` ≠ `prix`) ?
• La variable est définie APRÈS la ligne qui l'utilise ?
• Il manque un `import` (ex. `import os` avant `os.environ`) ?''')

E("python", '« TypeError: can only concatenate str (not "int") to str »', "typeerror, concatenate str, can only concatenate, str int",
'''Vous collez un texte et un nombre avec `+`. Utilisez une f-string :
```
age = 30
print(f"Vous avez {age} ans")   # ✔
print("Vous avez " + str(age))  # ✔ aussi
```''')

E("python", "« KeyError » quand je lis un dictionnaire", "keyerror, clé, dictionnaire, key error",
'''La clé n'existe pas dans le dictionnaire.
• Vérifiez l'orthographe exacte : `print(mon_dict.keys())`.
• Utilisez `.get()` avec une valeur par défaut :
```
email = user.get("email", "inconnu")
```''')

E("python", "« IndexError: list index out of range »", "indexerror, list index out of range, index",
'''Vous demandez un élément qui n'existe pas. Une liste de 3 éléments a les index 0, 1 et 2 (pas 3).
• Vérifiez la longueur : `len(ma_liste)`.
• Pour parcourir, préférez `for element in ma_liste:` aux index.''')

E("python", "« ValueError: invalid literal for int() »", "valueerror, invalid literal for int, input nombre, conversion",
'''Vous convertissez en nombre un texte qui n'en est pas un (souvent avec `input()`).
```
try:
    age = int(input("Âge : "))
except ValueError:
    print("Merci d'entrer un nombre")
```''')

E("python", "« AttributeError: 'NoneType' object has no attribute »", "attributeerror, nonetype, has no attribute, none",
'''Une variable vaut `None` (rien) alors que vous pensiez avoir un objet. Souvent, une fonction a oublié son `return`, ou une recherche n'a rien trouvé. Affichez la variable avec `print()` juste avant la ligne en erreur, et ajoutez un test `if objet is None:`.''')

E("python", "Comment lire un message d'erreur Python (Traceback) ?", "traceback, lire erreur, comprendre erreur, message erreur python",
'''Lisez-le de BAS en HAUT :
• la dernière ligne donne le TYPE d'erreur et l'explication (ex. `KeyError: 'email'`) ;
• juste au-dessus, le fichier et le numéro de ligne dans VOTRE code.
Ignorez les lignes qui parlent de bibliothèques (`site-packages`). Copiez-moi la dernière ligne pour une solution.''')

E("python", "« python » n'est pas reconnu / command not found", "python n'est pas reconnu, command not found, python introuvable, python3",
'''• Sur Mac et Linux, tapez `python3` au lieu de `python`.
• Sur Windows, réinstallez Python depuis python.org en cochant « Add Python to PATH », puis fermez et rouvrez le terminal.
• Vérifiez avec `python3 --version` (ou `py --version` sous Windows).''')

# ───────────────────────────── INSTALLATION / PIP ───────────────────────
E("pip", "« ModuleNotFoundError: No module named 'flask' »", "modulenotfounderror, no module named, module introuvable, import error, flask introuvable",
'''La bibliothèque n'est pas installée dans l'environnement utilisé.
1. Activez votre environnement virtuel :
```
source venv/bin/activate      # Mac / Linux
venv\\Scripts\\activate         # Windows
```
2. Installez : `pip install -r requirements.txt`
3. Dans VS Code : Ctrl+Shift+P > « Python: Select Interpreter » > choisissez celui du dossier `venv`.''')

E("pip", "« pip » n'est pas reconnu", "pip n'est pas reconnu, pip command not found, pip introuvable",
'''Utilisez pip via Python :
```
python3 -m pip install flask     # Mac / Linux
py -m pip install flask          # Windows
```
Une fois le venv activé, `pip` tout court fonctionne.''')

E("pip", "« externally-managed-environment » en installant avec pip", "externally-managed-environment, externally managed, pep 668",
'''Votre système protège son Python. Créez un environnement virtuel pour le projet (c'est la bonne pratique) :
```
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```''')

E("pip", "Windows refuse d'activer le venv (« l'exécution de scripts est désactivée »)", "execution de scripts est désactivée, executionpolicy, activate.ps1, powershell venv",
'''Dans PowerShell, autorisez les scripts pour votre utilisateur :
```
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```
Puis relancez `venv\\Scripts\\activate`. Vous pouvez aussi utiliser l'invite de commandes (cmd) plutôt que PowerShell.''')

E("pip", "C'est quoi requirements.txt ?", "requirements.txt, requirements, dépendances, pip freeze",
'''C'est la liste des bibliothèques du projet, avec leur version. Render l'utilise pour tout installer.
• Installer : `pip install -r requirements.txt`
• Après avoir ajouté une bibliothèque : `pip freeze > requirements.txt` (ou ajoutez la ligne à la main).
Oublier une bibliothèque dans ce fichier provoque un `ModuleNotFoundError` sur Render.''')

# ──────────────────────────────── GIT ───────────────────────────────────
E("git", "« fatal: not a git repository »", "not a git repository, fatal git, git init",
'''Vous n'êtes pas dans le dossier du projet, ou Git n'y est pas initialisé.
• Allez dans le bon dossier : `cd chemin/vers/mon-saas`
• S'il s'agit d'un nouveau projet : `git init`''')

E("git", "git push est refusé : « rejected » ou « fetch first »", "rejected, fetch first, non-fast-forward, push refusé, failed to push",
'''GitHub contient des changements que vous n'avez pas en local (souvent un README créé en ligne).
```
git pull --rebase origin main
git push
```''')

E("git", "« Authentication failed » ou « Permission denied » sur GitHub", "authentication failed, permission denied, password authentication, token github, publickey",
'''GitHub n'accepte plus les mots de passe dans le terminal.
• Le plus simple : installez GitHub Desktop, ou la CLI `gh` puis `gh auth login`.
• Sinon, créez un « Personal access token » (GitHub > Settings > Developer settings) et utilisez-le à la place du mot de passe.''')

E("git", "J'ai envoyé mon fichier .env (mes clés) sur GitHub !", "env sur github, clé sur github, mis ma clé, clés sur github, clé publique github, clé publiée, secret github, fuite clé, commit clé",
'''Urgence, dans cet ordre :
1. RÉGÉNÉREZ immédiatement les clés exposées : Stripe (Développeurs > Clés API > Renouveler), Supabase service_role (Settings > API), webhook Stripe.
2. Mettez les nouvelles clés dans Render.
3. Retirez le fichier du suivi :
```
echo ".env" >> .gitignore
git rm --cached .env
git commit -m "Retire .env"
git push
```
Supprimer le commit ne suffit pas : des robots scannent GitHub en permanence.''')

E("git", "Comment revenir en arrière après avoir cassé mon code ?", "revenir en arrière, annuler, git restore, git reset, cassé code",
'''• Annuler les changements d'un fichier non commité : `git restore fichier.py`
• Voir l'historique : `git log --oneline`
• Revenir temporairement à un ancien état : `git checkout <id-du-commit>`, puis `git checkout main` pour revenir.
D'où l'intérêt de commiter souvent, à chaque étape qui marche.''')

# ──────────────────────────────── FLASK ─────────────────────────────────
E("flask", "« Address already in use » / le port 5000 est occupé", "address already in use, port 5000, port occupé, airplay",
'''Un autre programme utilise le port. Sur Mac, c'est souvent AirPlay.
• Lancez sur un autre port : `flask --app app run --debug --port 5001`
• Ou fermez l'ancien serveur resté ouvert (Ctrl+C dans son terminal).
• Mac : Réglages > Général > AirDrop et Handoff > désactivez « Récepteur AirPlay ».''')

E("flask", "Erreur 404 Not Found sur ma route Flask", "404 not found, route introuvable, page introuvable flask",
'''• Vérifiez l'adresse exacte et le décorateur : `@app.get("/tarifs")` répond à `/tarifs`, pas à `/tarif`.
• La route est-elle définie AVANT `app.run()` ?
• Vérifiez la méthode : une route `@app.post` ne répond pas à une visite dans le navigateur (GET).''')

E("flask", "Erreur 405 Method Not Allowed", "405, method not allowed, méthode non autorisée",
'''La route existe, mais pas pour cette méthode HTTP. Exemple : vous envoyez un POST vers une route déclarée en `@app.get`. Ajoutez la bonne méthode : `@app.post("/api/taches")`, ou `@app.route("/x", methods=["GET", "POST"])`.''')

E("flask", "Erreur 500 Internal Server Error", "500, internal server error, erreur serveur",
'''Le code Python a planté. Le détail n'est JAMAIS dans le navigateur, il est dans :
• le terminal où tourne Flask (en local) ;
• l'onglet Logs du service sur Render (en ligne).
Lisez la dernière ligne du Traceback, puis demandez-moi la solution pour ce message précis.''')

E("flask", "Mes modifications n'apparaissent pas", "modifications n'apparaissent pas, changements pas pris en compte, recharger, cache",
'''• Lancez Flask avec `--debug` : il redémarre à chaque sauvegarde.
• Avez-vous bien enregistré le fichier (Ctrl+S) ?
• Rechargez sans cache : Ctrl+Shift+R.
• En ligne : avez-vous fait `git push` ? Render déploie seulement ce qui est sur GitHub.''')

E("flask", "request.get_json() renvoie None", "get_json none, json vide, request json, content-type",
'''Le navigateur n'a pas dit qu'il envoyait du JSON. Côté JavaScript :
```
fetch("/api/taches", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ titre: "Test" })
});
```
Côté Python, `request.get_json(silent=True) or {}` évite un plantage.''')

E("flask", "« TemplateNotFound » ou fichier static introuvable", "templatenotfound, static introuvable, send_from_directory, fichier introuvable",
'''Flask cherche les fichiers depuis le dossier du projet :
• templates Jinja dans `templates/` ;
• fichiers HTML/CSS/JS dans `static/`.
Lancez Flask depuis la racine du projet et vérifiez l'orthographe exacte (majuscules comprises : Render tourne sous Linux).''')

# ─────────────────────────────── SUPABASE ───────────────────────────────
E("supabase", "Ma requête Supabase renvoie une liste vide alors qu'il y a des données", "liste vide, supabase vide, aucune donnée, rls bloque, select vide",
'''C'est presque toujours la Row Level Security : RLS est activé, mais aucune policy n'autorise la lecture.
• Ajoutez une policy (SQL Editor) :
```
create policy "lire mes lignes" on public.taches
  for select to authenticated using (auth.uid() = user_id);
```
• Vérifiez que l'utilisateur est connecté (sinon `auth.uid()` est vide).
• Côté serveur, la clé service_role lit tout, sans RLS.''')

E("supabase", "« new row violates row-level security policy »", "violates row-level security, rls policy, insert refusé, 42501",
'''Vous insérez une ligne que RLS refuse. Il manque une policy `insert`, ou bien `user_id` ne correspond pas à l'utilisateur connecté.
```
create policy "créer mes lignes" on public.taches
  for insert to authenticated with check (auth.uid() = user_id);
```
Pour les achats de cette plateforme, c'est voulu : seul le webhook (service_role) écrit dans `purchases`.''')

E("supabase", '« relation "public.xxx" does not exist »', "relation does not exist, table n'existe pas, 42p01",
'''La table n'existe pas (ou pas avec ce nom). Exécutez `supabase/schema.sql` dans le SQL Editor. Vérifiez l'orthographe : Postgres met tout en minuscules, et `Lessons` ≠ `lessons`.''')

E("supabase", "Erreur 401 « Invalid API key » ou « No API key found »", "invalid api key, no api key found, 401 supabase, apikey",
'''• Vérifiez `SUPABASE_URL` et les clés dans `.env` ou sur Render : pas d'espace, pas de guillemets, clé complète.
• L'URL et les clés doivent venir du MÊME projet.
• Après avoir modifié `.env`, redémarrez Flask ; sur Render, le service redéploie automatiquement.''')

E("supabase", "Les e-mails de confirmation renvoient vers localhost", "localhost email, redirection localhost, site url, redirect url supabase",
'''Dans Supabase > Authentication > URL Configuration :
• Site URL : `https://votre-app.onrender.com` (ou votre domaine) ;
• Redirect URLs : ajoutez `https://votre-app.onrender.com/**`.''')

E("supabase", "« Email rate limit exceeded »", "rate limit exceeded, email rate limit, trop d'emails, limite email supabase",
'''Le service d'e-mail intégré de Supabase n'envoie que quelques e-mails par heure : il est fait pour les tests. Pour la production, branchez votre propre SMTP (Resend, Brevo…) dans Authentication > SMTP Settings.''')

E("supabase", "Mon projet Supabase est en pause", "projet en pause, paused, supabase inactif, restore project",
'''Les projets gratuits sont mis en pause après 7 jours sans activité. Ouvrez le tableau de bord Supabase et cliquez sur « Restore project ». Pour un SaaS en vente, passez au plan Pro, ou gardez une activité régulière.''')

E("supabase", "Comment changer la vidéo d'une leçon ?", "changer vidéo, changer la vidéo, modifier la vidéo, remplacer la vidéo, mes vidéos, video_url, ajouter vidéo, youtube, vimeo, mettre ma vidéo",
'''Supabase > Table Editor > table `lessons` > colonne `video_url` : collez un lien YouTube, Vimeo ou MP4 (en https). C'est visible sur le site en moins d'une minute. Laissez vide pour garder la vidéo animée intégrée.''')

# ─────────────────────────────── CLÉS API ───────────────────────────────
E("cles", "Quelle clé va dans le navigateur, et laquelle reste sur le serveur ?", "quelle clé, clé publique, clé secrète, anon, service_role, où mettre clé",
'''✔ Navigateur (publiques) : URL Supabase, clé `anon`, clé publishable Stripe (`pk_...`).
✖ Serveur uniquement (SECRÈTES) : clé `service_role` Supabase, clé secrète Stripe (`sk_...`), secret webhook (`whsec_...`).
Une clé secrète ne doit jamais apparaître dans le HTML, le JavaScript, une capture d'écran ou sur GitHub.''')

E("cles", "« KeyError: 'SUPABASE_URL' » / variable d'environnement absente", "keyerror supabase_url, os.environ, variable absente, env not found, dotenv",
'''Python ne trouve pas la variable.
• En local : le fichier s'appelle-t-il exactement `.env` (pas `.env.txt`) et se trouve-t-il à la racine ? Le code appelle-t-il `load_dotenv()` ?
• Sur Render : ajoutez la variable dans Environment, puis redéployez.
• Pas d'espaces autour du `=` : `SUPABASE_URL=https://...`.''')

E("cles", "Mon fichier .env n'est pas lu", "env pas lu, dotenv marche pas, load_dotenv",
'''1. `pip install python-dotenv`
2. En haut de `app.py` : `from dotenv import load_dotenv` puis `load_dotenv()`.
3. Lancez Flask depuis le dossier qui contient `.env`.
4. Sous Windows, vérifiez que le fichier ne s'appelle pas `.env.txt` (affichez les extensions).''')

E("cles", "Différence entre clé de test et clé live ?", "test live, sk_test, sk_live, mode test, mode live",
'''Stripe a deux mondes séparés :
• test (`sk_test_`, `pk_test_`) : faux paiements, carte 4242 4242 4242 4242 ;
• live (`sk_live_`) : vrais paiements.
Les produits, liens de paiement et webhooks ne sont PAS partagés entre les deux : recréez-les en live et remplacez TOUTES les variables Stripe sur Render.''')

# ──────────────────────────────── STRIPE ────────────────────────────────
E("stripe", "Le webhook Stripe renvoie 400 « Signature invalide »", "signature invalide, signatureverificationerror, no signatures found, webhook 400, whsec",
'''• `STRIPE_WEBHOOK_SECRET` doit être le secret de CE endpoint (Développeurs > Webhooks > votre endpoint > Révéler).
• En local avec la Stripe CLI, le secret est différent : utilisez celui affiché par `stripe listen`.
• Le secret de test et le secret live sont différents.
• Le code doit lire le corps brut : `request.get_data()`, et pas `request.json`.''')

E("stripe", "Le client a payé mais rien n'apparaît dans la table purchases", "purchases vide, achat pas enregistré, webhook ne marche pas, paiement pas débloqué",
'''Vérifiez dans l'ordre :
1. Stripe > Développeurs > Webhooks > votre endpoint : les tentatives sont-elles en erreur ? Cliquez dessus pour voir la réponse du serveur.
2. L'URL est bien `https://votre-app.onrender.com/webhook/stripe`, avec l'événement `checkout.session.completed`.
3. Les variables `STRIPE_LINK_ID_...` contiennent les bons identifiants `plink_...` (sinon le palier est inconnu).
4. Logs Render : cherchez « Achat non rattaché ».
Vous pouvez renvoyer un événement depuis Stripe (bouton « Renvoyer ») après correction.''')

E("stripe", "Où trouver l'ID plink_ d'un lien de paiement ?", "plink, id lien paiement, payment link id, identifiant lien",
'''Stripe > Liens de paiement > cliquez sur le lien : l'identifiant `plink_...` apparaît dans l'adresse de la page et dans le détail du lien. Copiez-le dans la variable `STRIPE_LINK_ID_<PALIER>` sur Render.''')

E("stripe", "Comment tester un paiement sans payer ?", "tester paiement, carte test, 4242, faux paiement, mode test",
'''En mode test, utilisez la carte `4242 4242 4242 4242`, n'importe quelle date future, n'importe quel CVC et code postal. Pour tester un refus : `4000 0000 0000 0002`. Pour la double authentification 3D Secure : `4000 0025 0000 3155`.''')

E("stripe", "Après le paiement, le client n'est pas redirigé vers mon site", "redirection après paiement, page merci, confirmation stripe, retour site",
'''Dans le lien de paiement > onglet « Après le paiement » : choisissez « Ne pas afficher de page de confirmation » puis « Rediriger vers votre site », avec `https://votre-app.onrender.com/#merci`. L'accès, lui, est ouvert par le webhook, même si le client ferme l'onglet.''')

E("stripe", "Comment rembourser un client ?", "rembourser, remboursement, refund, annuler achat",
'''Stripe > Paiements > ouvrez le paiement > « Rembourser ». Pour retirer l'accès, supprimez la ligne correspondante dans la table `purchases` de Supabase.''')

E("stripe", "Comment proposer un abonnement mensuel au lieu d'un paiement unique ?", "abonnement, mensuel, récurrent, subscription, paiement récurrent",
'''Dans Stripe, créez un prix « Récurrent » (mensuel) et un lien de paiement associé. Côté serveur, écoutez aussi `customer.subscription.deleted` pour retirer l'accès quand l'abonnement s'arrête. Pensez au portail client Stripe pour que l'élève gère son abonnement lui-même.''')

# ──────────────────────────────── RENDER ────────────────────────────────
E("render", "Le déploiement Render échoue (« Build failed »)", "build failed, déploiement échoue, render erreur build, deploy failed",
'''Ouvrez Render > votre service > Events > le déploiement en échec > Logs. Les causes fréquentes :
• `requirements.txt` absent ou mal nommé (à la racine du dépôt) ;
• une bibliothèque mal orthographiée ou une version qui n'existe pas ;
• `PYTHON_VERSION` invalide (ex. `3.12.7`).''')

E("render", "« ModuleNotFoundError » seulement sur Render", "modulenotfounderror render, marche en local pas en ligne, module manquant render",
'''La bibliothèque est installée sur votre ordinateur, mais pas listée dans `requirements.txt`. Ajoutez-la (ou `pip freeze > requirements.txt`), commitez et poussez. Render réinstalle tout à chaque déploiement.''')

E("render", "« gunicorn: command not found » ou « Failed to find attribute 'app' »", "gunicorn command not found, failed to find attribute, gunicorn app:app, start command",
'''• Ajoutez `gunicorn` dans `requirements.txt`.
• La commande de démarrage est `gunicorn app:app` : le fichier `app.py` à la racine contient une variable `app = Flask(...)`. Si votre fichier s'appelle `main.py`, utilisez `gunicorn main:app`.''')

E("render", "Mon site Render met 30 secondes à charger", "lent, 30 secondes, render lent, mise en veille, cold start, spin down",
'''C'est la mise en veille du plan gratuit : après 15 minutes sans visite, le service s'endort, et la première visite le réveille. Pour un site qui vend, passez au plan Starter : le service reste allumé en permanence.''')

E("render", "Ça marche en local mais pas sur Render", "marche en local pas en ligne, fonctionne local, production erreur, render ne marche pas",
'''Les 4 causes principales :
1. Une variable d'environnement manquante sur Render (comparez avec votre `.env`).
2. Une bibliothèque absente de `requirements.txt`.
3. Les majuscules dans un nom de fichier (Linux y est sensible, pas Windows ni Mac).
4. Des adresses `localhost` restées dans Supabase ou Stripe.
L'onglet Logs de Render donne l'erreur exacte.''')

E("render", "Comment brancher mon propre nom de domaine ?", "nom de domaine, domaine personnalisé, custom domain, dns, www",
'''1. Render > votre service > Settings > Custom Domains > ajoutez `monsite.com` et `www.monsite.com`.
2. Chez votre registrar (OVH, Gandi, Namecheap…), créez les enregistrements DNS que Render affiche.
3. Le HTTPS s'active tout seul après la propagation (de quelques minutes à 24 h).
4. Mettez à jour l'adresse dans Supabase (Site URL) et dans Stripe (redirection et webhook).''')

E("render", "Où voir les erreurs de mon site en ligne ?", "logs render, voir erreurs en ligne, journal, debug production",
'''Render > votre service > Logs : chaque requête et chaque erreur Python s'y affichent en direct. Filtrez avec « error » ou « Traceback ». La page `/healthz` de votre site indique aussi si Supabase et Stripe sont bien configurés.''')

E("render", "Que vérifie la page /healthz ?", "healthz, santé, vérifier configuration, supabase true",
'''`https://votre-app.onrender.com/healthz` renvoie `{"status":"ok","supabase":true,"stripe":true}` quand tout est configuré. Un `false` indique une variable manquante sur Render : clés Supabase pour `supabase`, et `STRIPE_SECRET_KEY` pour `stripe`.''')


# ─────────────────────────────── NETLIFY ────────────────────────────────
E("netlify", "Erreur « Page not found » quand je rafraîchis une page sur Netlify", "page not found netlify, 404 netlify, rafraîchir 404, spa netlify, redirects",
'''Votre site est une application d'une seule page : Netlify cherche un fichier qui n'existe pas. Ajoutez dans `netlify.toml` :
```
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```
Vous pouvez aussi mettre une ligne `/*  /index.html  200` dans un fichier `_redirects` du dossier publié.''')

E("netlify", "Mon API Flask ne fonctionne pas sur Netlify", "flask netlify, python netlify, api netlify marche pas, serveur netlify",
'''Netlify n'exécute pas de serveur Python en continu : ses fonctions s'écrivent en JavaScript, TypeScript ou Go. Gardez l'API Flask sur Render, et faites passer les appels par un proxy Netlify :
```
[[redirects]]
  from = "/api/*"
  to = "https://votre-app.onrender.com/api/:splat"
  status = 200
  force = true
```''')

E("netlify", "Le déploiement Netlify échoue (« Build failed » ou « Deploy directory does not exist »)", "build failed netlify, deploy directory does not exist, publish directory, netlify erreur deploy",
'''• Vérifiez le dossier publié : `publish = "static"` doit pointer vers le dossier qui contient `index.html`.
• Pour du HTML pur, il n'y a rien à construire : `command = ""`.
• Lisez le journal : Netlify > Deploys > le déploiement en échec > Deploy log.''')

E("netlify", "Où mettre les variables d'environnement sur Netlify ?", "variables netlify, env netlify, clé netlify, environment variables netlify",
'''Netlify > Site configuration > Environment variables. Après un ajout, relancez un déploiement (Deploys > Trigger deploy). Rappel : tout ce qui part dans un site statique est visible par les visiteurs. N'y mettez que des clés publiques ; les clés secrètes restent sur Render.''')

E("netlify", "Netlify ou Vercel ?", "netlify ou vercel, vercel, différence netlify vercel",
'''Les deux sont excellents pour un site statique ou un front JavaScript, avec des plans gratuits proches. Vercel est très lié à Next.js ; Netlify est souvent plus simple pour du HTML pur, avec ses formulaires intégrés. Pour l'API Python de la formation, gardez Render dans les deux cas.''')

# ───────────────────────────────── AWS ──────────────────────────────────
E("aws", "J'ai peur d'une facture AWS surprise", "facture aws, coût aws, budget aws, payer aws, free tier, surprise",
'''1. Billing > Budgets : créez un budget mensuel (par exemple 10 €) avec une alerte e-mail à 80 %.
2. Supprimez ce que vous n'utilisez plus : instances EC2, bases RDS, adresses IP élastiques.
3. Vérifiez la région en haut à droite : des ressources oubliées dans une autre région continuent de coûter.
4. En cas de facture anormale, contactez rapidement le support AWS.''')

E("aws", "« AccessDenied » sur S3", "accessdenied, access denied s3, 403 s3, bucket refuse, s3 permission",
'''• L'utilisateur IAM n'a pas le droit : ajoutez une politique qui autorise `s3:GetObject` et `s3:PutObject` sur ce bucket.
• Le bucket est privé (c'est bien) : pour donner accès à une vidéo, générez un lien temporaire avec `generate_presigned_url` depuis le serveur.
• Vérifiez la région du bucket dans `AWS_DEFAULT_REGION`.''')

E("aws", "Quel service AWS pour héberger mon application Flask ?", "héberger flask aws, ec2, app runner, elastic beanstalk, lightsail, aws flask",
'''Du plus simple au plus technique :
• App Runner : envoie votre image Docker, AWS s'occupe du reste (le plus proche de Render).
• Elastic Beanstalk : déploie du code Python avec peu de configuration.
• Lightsail : petit serveur à prix fixe.
• EC2 : serveur complet, que vous gérez entièrement.
Pour débuter, Render reste plus simple et moins risqué.''')

E("aws", "Ma clé AWS a fuité ou a été publiée", "clé aws publiée, access key leak, aws compromis, minage, clé aws github",
'''Urgence absolue :
1. IAM > Utilisateurs > Identifiants de sécurité : désactivez puis supprimez la clé.
2. Créez-en une nouvelle et mettez-la à jour sur votre serveur.
3. Vérifiez toutes les régions : des pirates lancent souvent des serveurs de minage.
4. Contactez le support AWS si des frais apparaissent, et activez la double authentification sur le compte racine.''')

# ──────────────────────────────── DOCKER ────────────────────────────────
E("docker", "« Cannot connect to the Docker daemon »", "cannot connect to the docker daemon, docker daemon, docker not running, docker desktop",
'''Docker n'est pas démarré. Lancez Docker Desktop (Mac ou Windows) et attendez qu'il indique « running ». Sous Linux : `sudo systemctl start docker`, puis ajoutez votre utilisateur au groupe docker pour éviter `sudo`.''')

E("docker", "Mon conteneur tourne mais le site est inaccessible", "conteneur inaccessible, docker port, localhost docker, 0.0.0.0, connection refused docker",
'''Deux causes fréquentes :
• Le serveur écoute sur `127.0.0.1` dans le conteneur : il doit écouter sur `0.0.0.0` (`gunicorn app:app -b 0.0.0.0:8000`).
• Le port n'est pas publié : lancez avec `docker run -p 8000:8000 …`.''')

E("docker", "Mon image Docker est énorme ou se reconstruit lentement", "image lourde, docker lent, build lent, dockerignore, taille image",
'''• Partez de `python:3.12-slim` plutôt que `python:3.12`.
• Copiez `requirements.txt` et installez les dépendances AVANT de copier le reste du code : Docker réutilise ce cache.
• Ajoutez un `.dockerignore` avec `venv/`, `.git/`, `.env`, `__pycache__/`.''')

# ──────────────────────────────── E-MAILS ───────────────────────────────
E("emails", "Mes e-mails arrivent dans les spams", "spam, courrier indésirable, email spam, spf, dkim, dmarc, délivrabilité",
'''1. Vérifiez votre domaine chez votre service d'envoi (Resend, Brevo…) et ajoutez les enregistrements DNS SPF, DKIM et DMARC.
2. Envoyez depuis une adresse de votre domaine, jamais depuis @gmail.com.
3. Évitez les sujets « PROMO !!! » et les e-mails qui ne contiennent qu'une image.
4. Testez votre note sur mail-tester.com.''')

E("emails", "Resend renvoie une erreur 403 ou « domain is not verified »", "resend 403, domain is not verified, resend erreur, validation_error resend",
'''Le domaine de l'adresse `from` n'est pas encore vérifié. Dans Resend > Domains, ajoutez les enregistrements DNS indiqués, puis attendez la validation (de quelques minutes à quelques heures). En attendant, testez avec l'adresse fournie par Resend, vers votre propre e-mail.''')

# ───────────────────────────── IA ET SUIVI ──────────────────────────────
E("ia", "L'API d'IA renvoie une erreur 401 (authentication_error)", "authentication_error, 401 anthropic, invalid x-api-key, clé ia invalide, anthropic_api_key",
'''La clé est absente ou incorrecte.
• Vérifiez la variable `ANTHROPIC_API_KEY` sur Render : clé complète, sans espace ni guillemets.
• Vérifiez que la clé n'a pas été désactivée dans la console du fournisseur.
• Redéployez après la modification.''')

E("ia", "L'IA répond « 429 rate limit » ou « overloaded »", "429, rate limit, rate_limit_error, overloaded, trop de requêtes ia",
'''Trop de requêtes en peu de temps, ou un service momentanément saturé.
• Réessayez après quelques secondes (le SDK officiel réessaie déjà automatiquement quelques fois).
• Limitez le nombre de questions par élève et par minute.
• Si cela arrive souvent, consultez vos limites d'usage dans la console du fournisseur.''')

E("ia", "Combien coûte l'IA dans mon SaaS et comment limiter la facture ?", "coût ia, prix ia, tokens, facture ia, limiter coût",
'''Vous payez au nombre de tokens (des morceaux de mots) envoyés et reçus. Une question courte avec sa réponse coûte en général une fraction de centime. Pour garder le contrôle :
• plafonnez `max_tokens` ;
• limitez les questions par élève et par jour ;
• réservez l'IA aux élèves connectés ou payants ;
• fixez une limite de dépense mensuelle dans la console du fournisseur.''')

E("ia", "Comment être prévenu quand mon site plante ?", "alerte erreur, sentry, être prévenu, surveiller site, monitoring, uptime",
'''• Sentry (gratuit pour démarrer) : chaque erreur Python vous est envoyée par e-mail, avec la ligne de code. Ajoutez `sentry-sdk[flask]` et la variable `SENTRY_DSN`.
• UptimeRobot : vérifie `/healthz` toutes les 5 minutes et vous alerte si le site ne répond plus.''')

E("stripe", "Comment retirer l'accès quand un abonnement est annulé ?", "abonnement annulé, résiliation, subscription deleted, impayé, past_due, retirer accès",
'''Écoutez les événements `customer.subscription.updated` et `customer.subscription.deleted` dans le webhook. Enregistrez le statut dans une table `subscriptions`, puis n'ouvrez l'accès que si le statut est `active` ou `trialing`. Activez aussi les relances automatiques des cartes refusées dans Stripe (Paramètres > Facturation).''')



def export():
    return {"categories": [{"id": i, "title": t} for i, t in CATEGORIES], "entries": KB}
