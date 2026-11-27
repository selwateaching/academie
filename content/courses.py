"""
Contenu pédagogique de l'Académie SaaS.
Modifiez ce fichier puis lancez :  python content/courses.py
-> régénère content/courses.json (utilisé par le seed Supabase et la démo).

Chaque leçon :
  slides   = les "scènes" de la vidéo-cours (titre + texte narré). Le texte
             narré sert AUSSI de script de tournage si vous enregistrez votre
             propre vidéo.
  video_url = laissez vide pour la vidéo-cours animée intégrée, ou collez un
             lien YouTube / Vimeo / MP4 (Supabase Storage, Bunny...) .
"""
import json, pathlib

LEVELS = [
    {"id": "debutant", "position": 1, "title": "Débutant", "subtitle": "Les fondations",
     "price_eur": 49,
     "pitch": "Comprendre comment marche une application SaaS, écrire vos premières pages HTML/CSS et vos premiers programmes Python."},
    {"id": "intermediaire", "position": 2, "title": "Intermédiaire", "subtitle": "Construire l'application",
     "price_eur": 99,
     "pitch": "Créer un vrai serveur Python avec Flask, une API, une base de données Supabase, l'authentification et la gestion des clés API."},
    {"id": "expert", "position": 3, "title": "Expert", "subtitle": "Lancer et vendre",
     "price_eur": 199,
     "pitch": "Architecture multi-clients, paiements Stripe et liens de paiement, webhooks, déploiement sur Render, sécurité et lancement."},
    {"id": "avance", "position": 4, "title": "Aller plus loin", "subtitle": "AWS, Netlify, Docker, IA",
     "price_eur": 149,
     "pitch": "Les autres hébergeurs (AWS, Netlify, Vercel), Docker, les e-mails automatiques, les abonnements mensuels, le suivi des erreurs et l'IA dans votre SaaS."},
]

PACK = {"id": "pack", "title": "Pack complet", "price_eur": 349,
        "pitch": "Les 4 paliers, accès à vie et mises à jour."}

L = []  # leçons


def lesson(level, pos, id, title, minutes, summary, slides, code, exercise, free=False):
    L.append({
        "id": id, "level_id": level, "position": pos, "title": title,
        "minutes": minutes, "is_free": free, "summary": summary,
        "slides": [{"t": t, "s": s} for t, s in slides],
        "code": {"lang": code[0], "src": code[1].strip("\n")},
        "exercise": exercise, "video_url": "",
    })


# ───────────────────────────── PALIER 1 · DÉBUTANT ─────────────────────────────
lesson("debutant", 1, "c-est-quoi-un-saas", "C'est quoi une application SaaS ?", 8,
    "Le modèle SaaS expliqué simplement : navigateur, serveur, base de données et abonnement.",
    [
        ("SaaS = logiciel en location", "SaaS veut dire Software as a Service. Au lieu d'installer un logiciel, votre client l'utilise dans son navigateur et paie un abonnement ou un accès. Netflix, Canva ou Notion sont des SaaS."),
        ("Les 3 pièces du puzzle", "Une application SaaS a toujours trois pièces. Le front, ce que l'utilisateur voit, écrit en HTML, CSS et JavaScript. Le back, le serveur qui réfléchit, ici en Python. Et la base de données, qui garde les informations : chez nous, Supabase."),
        ("Le trajet d'un clic", "Quand l'utilisateur clique, le navigateur envoie une requête au serveur. Le serveur vérifie qui il est, lit ou écrit dans la base de données, puis renvoie une réponse. Tout le web fonctionne avec ce aller-retour."),
        ("Où gagne-t-on de l'argent ?", "L'argent arrive grâce à un service de paiement comme Stripe. Le client paie via un lien de paiement, Stripe prévient votre serveur, et votre serveur débloque l'accès. C'est exactement ce que fait cette plateforme."),
        ("Votre feuille de route", "Palier débutant : les bases HTML, CSS et Python. Palier intermédiaire : serveur, base de données, connexion. Palier expert : paiements, mise en ligne sur Render et sécurité. Puis le palier Aller plus loin : AWS, Netlify, Docker, e-mails, abonnements et intelligence artificielle. À la fin, vous saurez construire et vendre votre propre SaaS."),
    ],
    ("text", """
Navigateur (HTML/CSS/JS)
      │  requête HTTP  ▼
Serveur Python (Flask)  ──►  Supabase (base de données + comptes)
      │  réponse JSON  ▲
Stripe (paiement)  ── webhook ──►  Serveur  ──► accès débloqué
"""),
    "Choisissez un SaaS que vous utilisez. Notez ce qui relève du front, du back et de la base de données, et comment il vous fait payer.",
    free=True)

lesson("debutant", 2, "html-structure", "HTML : la structure d'une page", 12,
    "Les balises essentielles pour construire n'importe quelle page web.",
    [
        ("HTML, le squelette", "HTML décrit le contenu d'une page : titres, paragraphes, images, liens, boutons. Ce n'est pas un langage de programmation, c'est un langage de structure, fait de balises."),
        ("Une balise, ça s'ouvre et ça se ferme", "Une balise s'écrit entre chevrons. On ouvre avec h1, on ferme avec barre oblique h1. Tout ce qui est entre les deux est le contenu. Certaines balises comme img n'ont pas de fermeture."),
        ("Le squelette minimal", "Chaque page commence par doctype html, puis la balise html. Dans head, on met les informations invisibles : le titre de l'onglet, l'encodage. Dans body, on met tout ce qui s'affiche."),
        ("Les balises à connaître", "h1 à h6 pour les titres, p pour les paragraphes, a pour les liens avec l'attribut href, img pour les images avec src et alt, ul et li pour les listes, button pour les boutons, form et input pour les formulaires."),
        ("Bonne pratique", "Utilisez des balises qui ont du sens : header, main, section, footer. Google et les lecteurs d'écran comprennent mieux votre page. Et ajoutez toujours un texte alt à vos images."),
    ],
    ("html", """
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mon premier SaaS</title>
</head>
<body>
  <header>
    <h1>TaskFlow</h1>
    <p>Gérez vos tâches en 2 clics.</p>
  </header>
  <main>
    <section>
      <h2>Fonctionnalités</h2>
      <ul>
        <li>Listes illimitées</li>
        <li>Rappels par e-mail</li>
      </ul>
      <a href="#tarifs">Voir les tarifs</a>
      <button>Commencer gratuitement</button>
    </section>
  </main>
  <footer>© 2026 TaskFlow</footer>
</body>
</html>
"""),
    "Créez index.html avec la page d'accueil de votre futur SaaS : un titre, une phrase d'accroche, une liste de 3 fonctionnalités et un bouton.")

lesson("debutant", 3, "css-style", "CSS : donner du style", 14,
    "Couleurs, polices, marges et mise en page avec Flexbox.",
    [
        ("CSS, la peinture", "Si HTML est le squelette, CSS est la peau et les vêtements. Il dit quelle couleur, quelle taille, quelle position donner à chaque élément."),
        ("Sélecteur, propriété, valeur", "Une règle CSS a trois parties. Le sélecteur dit à qui on parle, par exemple h1 ou point bouton. La propriété dit quoi changer, par exemple color. La valeur dit comment : par exemple bleu marine."),
        ("Le modèle de boîte", "Chaque élément est une boîte. padding est l'espace à l'intérieur, border la bordure, margin l'espace à l'extérieur. Comprendre ça résout quatre-vingts pour cent des problèmes de mise en page."),
        ("Flexbox pour aligner", "display flex transforme un conteneur en rangée. justify-content répartit horizontalement, align-items aligne verticalement, gap ajoute de l'espace entre les éléments. C'est l'outil numéro un pour les menus et les cartes."),
        ("Responsive : penser mobile", "Plus de la moitié des visiteurs sont sur téléphone. Avec une media query, vous changez la mise en page sous une certaine largeur, par exemple passer de trois colonnes à une seule."),
    ],
    ("css", """
:root {
  --marine: #0b1f3a;
  --turquoise: #14c8c0;
}
body {
  margin: 0;
  font-family: Inter, system-ui, sans-serif;
  color: var(--marine);
}
header {
  background: var(--marine);
  color: white;
  padding: 48px 24px;
}
.btn {
  background: var(--turquoise);
  color: var(--marine);
  padding: 12px 20px;
  border: 0;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
}
.cartes {
  display: flex;
  gap: 16px;
}
@media (max-width: 600px) {
  .cartes { flex-direction: column; }
}
"""),
    "Ajoutez un fichier style.css à votre page : en-tête bleu marine, bouton turquoise, et 3 cartes de fonctionnalités qui s'empilent sur mobile.")

lesson("debutant", 4, "python-bases", "Python : variables, conditions, boucles", 15,
    "Les trois briques de base de toute logique de programme.",
    [
        ("Pourquoi Python ?", "Python est le langage le plus simple à lire. Il sert à créer des serveurs web, automatiser des tâches, analyser des données et faire de l'intelligence artificielle. C'est le cerveau de notre SaaS."),
        ("Les variables", "Une variable est une boîte avec une étiquette. prix égale 49 range le nombre 49 dans la boîte prix. Python devine tout seul le type : nombre entier, nombre à virgule, texte entre guillemets, ou vrai et faux."),
        ("Les conditions", "if permet de prendre une décision. Si l'utilisateur a payé, on affiche la leçon, sinon on affiche le bouton d'achat. Attention : en Python, ce qui dépend du if est décalé de quatre espaces. Cette indentation est obligatoire."),
        ("Les boucles", "for répète une action pour chaque élément d'une liste. Par exemple, pour chaque leçon du palier, afficher son titre. while répète tant qu'une condition est vraie."),
        ("Tester tout de suite", "Ouvrez un terminal, tapez python3, et écrivez vos lignes une par une. Ou créez un fichier main point py et lancez python3 main point py. Pratiquez chaque jour dix minutes, c'est le secret."),
    ],
    ("python", """
prix = 49
a_paye = True
lecons = ["HTML", "CSS", "Python"]

if a_paye:
    print("Bienvenue ! Voici vos leçons :")
    for numero, titre in enumerate(lecons, start=1):
        print(f"  {numero}. {titre}")
else:
    print(f"Débloquez le palier pour {prix} €")

# Boucle while : compte à rebours
secondes = 3
while secondes > 0:
    print(secondes)
    secondes -= 1
print("Lancement !")
"""),
    "Écrivez un programme qui demande l'âge de l'utilisateur avec input(), puis affiche « Tarif étudiant » si l'âge est inférieur à 26, sinon « Tarif normal ».")

lesson("debutant", 5, "python-fonctions", "Python : fonctions, listes, dictionnaires", 16,
    "Organiser son code et manipuler des données comme dans une vraie application.",
    [
        ("La fonction, une recette", "Une fonction est une recette réutilisable. On la définit avec def, on lui donne des ingrédients appelés paramètres, et elle renvoie un résultat avec return. On écrit une fois, on utilise partout."),
        ("Les listes", "Une liste range plusieurs valeurs dans l'ordre, entre crochets. On ajoute avec append, on lit avec un numéro qui commence à zéro, et on mesure avec len."),
        ("Les dictionnaires", "Un dictionnaire range des valeurs avec des clés, entre accolades. Un utilisateur, c'est un dictionnaire : email, nom, palier acheté. C'est exactement la forme des données JSON échangées sur le web."),
        ("Listes de dictionnaires", "Une table de base de données ressemble à une liste de dictionnaires : chaque ligne est un dictionnaire. Quand Supabase vous répond, vous recevez justement ça."),
        ("Les erreurs ne sont pas graves", "Quand Python affiche une erreur, lisez la dernière ligne : elle dit quoi et où. KeyError, la clé n'existe pas. IndentationError, un décalage est faux. Avec try et except, vous gérez les erreurs proprement."),
    ],
    ("python", """
def prix_ttc(prix_ht, tva=0.20):
    \"\"\"Renvoie le prix TTC arrondi à 2 décimales.\"\"\"
    return round(prix_ht * (1 + tva), 2)

utilisateurs = [
    {"email": "lea@mail.fr", "palier": "debutant", "progression": 80},
    {"email": "sam@mail.fr", "palier": "expert", "progression": 35},
]

def a_acces(user, palier):
    return user["palier"] == palier or user["palier"] == "pack"

for u in utilisateurs:
    statut = "✔" if a_acces(u, "expert") else "✖"
    print(u["email"], statut, f"{u['progression']} %")

print(prix_ttc(49))  # 58.8

try:
    print(utilisateurs[0]["telephone"])
except KeyError:
    print("Pas de téléphone enregistré")
"""),
    "Créez une fonction moyenne_progression(utilisateurs) qui renvoie la progression moyenne de la liste ci-dessus.")

lesson("debutant", 6, "outils-dev", "Installer son atelier : VS Code, Git, GitHub", 13,
    "Les outils de tous les développeurs pros, installés et configurés.",
    [
        ("VS Code, votre éditeur", "Visual Studio Code est l'éditeur gratuit le plus utilisé. Installez les extensions Python, Prettier et Live Server : cette dernière recharge votre page HTML à chaque sauvegarde."),
        ("Python et le terminal", "Installez Python 3 depuis python point org. Sur Windows, cochez Add Python to PATH. Le terminal est votre télécommande : cd pour changer de dossier, ls ou dir pour lister, python3 pour lancer un fichier."),
        ("L'environnement virtuel", "Chaque projet doit avoir sa boîte à outils isolée. python3 tiret m venv venv crée la boîte, puis on l'active. Ensuite pip install installe les bibliothèques uniquement pour ce projet."),
        ("Git, la machine à remonter le temps", "Git enregistre des photos de votre code appelées commits. Si vous cassez quelque chose, vous revenez en arrière. git add, git commit, et c'est sauvegardé."),
        ("GitHub, et pourquoi c'est vital", "GitHub stocke votre code en ligne. C'est aussi là que Render ira chercher votre code pour le mettre en ligne automatiquement à chaque git push. Créez votre compte dès aujourd'hui."),
    ],
    ("bash", """
# 1. Créer le projet
mkdir mon-saas && cd mon-saas
python3 -m venv venv
source venv/bin/activate        # Windows : venv\\Scripts\\activate
pip install flask

# 2. Git
git init
echo "venv/" >> .gitignore
echo ".env" >> .gitignore       # JAMAIS de clés API sur GitHub
git add .
git commit -m "Premier commit"

# 3. Envoyer sur GitHub (après avoir créé le dépôt sur github.com)
git branch -M main
git remote add origin https://github.com/VOTRE-NOM/mon-saas.git
git push -u origin main
"""),
    "Créez un dépôt GitHub « mon-saas », poussez-y votre page HTML/CSS et votre fichier Python des leçons précédentes.")

# ─────────────────────────── PALIER 2 · INTERMÉDIAIRE ──────────────────────────
lesson("intermediaire", 1, "javascript-fetch", "JavaScript essentiel : le DOM et fetch", 15,
    "Rendre une page vivante et parler à un serveur sans recharger.",
    [
        ("Le rôle de JavaScript", "HTML structure, CSS décore, JavaScript fait bouger. Il réagit aux clics, modifie la page et discute avec le serveur. C'est le seul langage que le navigateur comprend nativement."),
        ("Le DOM", "Le DOM est la représentation de votre page que JavaScript peut modifier. document point querySelector trouve un élément, textContent change son texte, addEventListener écoute un clic."),
        ("fetch : appeler une API", "fetch envoie une requête à un serveur et récupère la réponse. On l'utilise avec await pour attendre la réponse, puis point json pour la transformer en objet utilisable."),
        ("Envoyer des données", "Pour envoyer des données, on précise method POST, l'en-tête Content-Type application json, et le corps avec JSON point stringify. C'est ainsi que votre page enregistre une progression ou un formulaire."),
        ("Sécurité : textContent plutôt qu'innerHTML", "Quand vous affichez une donnée venue d'un utilisateur, utilisez textContent. innerHTML exécuterait du code caché dans le texte : c'est la faille XSS, l'une des plus courantes."),
    ],
    ("javascript", """
const bouton = document.querySelector("#charger");
const liste = document.querySelector("#lecons");

bouton.addEventListener("click", async () => {
  bouton.disabled = true;
  try {
    const rep = await fetch("/api/catalog");
    if (!rep.ok) throw new Error("Erreur " + rep.status);
    const data = await rep.json();
    liste.innerHTML = "";
    for (const lecon of data.lessons) {
      const li = document.createElement("li");
      li.textContent = lecon.title;     // sûr contre le XSS
      liste.append(li);
    }
  } catch (e) {
    liste.textContent = "Impossible de charger : " + e.message;
  } finally {
    bouton.disabled = false;
  }
});
"""),
    "Ajoutez à votre page un bouton qui récupère https://api.github.com/users/VOTRE-NOM avec fetch et affiche votre nombre de dépôts publics.",
    free=True)

lesson("intermediaire", 2, "flask-serveur", "Flask : votre premier serveur Python", 16,
    "Transformer Python en serveur web qui répond aux navigateurs.",
    [
        ("Flask en une phrase", "Flask est une petite bibliothèque Python qui transforme une fonction en page web. Chaque adresse, appelée route, déclenche une fonction qui renvoie du HTML ou du JSON."),
        ("Une route", "Le décorateur app point route avec une barre oblique dit : quand quelqu'un visite l'accueil, exécute cette fonction. Ce que la fonction renvoie est envoyé au navigateur."),
        ("Servir vos pages HTML", "Mettez vos fichiers HTML, CSS et JS dans un dossier static. Flask les sert directement. C'est ainsi que cette plateforme sert son interface."),
        ("Le mode développement", "flask run tiret tiret debug lance le serveur sur votre ordinateur, à l'adresse localhost deux points cinq mille. Le mode debug recharge le serveur à chaque modification et affiche les erreurs en détail."),
        ("En production : gunicorn", "Le serveur intégré de Flask est fait pour développer. En ligne, on utilise gunicorn, plus robuste. Sur Render, la commande de démarrage sera gunicorn app deux points app."),
    ],
    ("python", """
# app.py
from flask import Flask, send_from_directory, jsonify

app = Flask(__name__, static_folder="static")

@app.get("/")
def accueil():
    return send_from_directory("static", "index.html")

@app.get("/bonjour/<prenom>")
def bonjour(prenom):
    return f"<h1>Bonjour {prenom.capitalize()} 👋</h1>"

@app.get("/healthz")
def sante():
    return jsonify(status="ok")

if __name__ == "__main__":
    app.run(debug=True)

# Terminal :
#   pip install flask gunicorn
#   flask --app app run --debug
"""),
    "Créez un serveur Flask qui sert votre page d'accueil sur / et ajoutez une route /tarifs qui renvoie une page avec vos 3 offres.")

lesson("intermediaire", 3, "api-rest", "Créer une API REST en Python", 17,
    "Routes, méthodes HTTP, JSON et codes de réponse comme les pros.",
    [
        ("API, le serveur qui parle JSON", "Une API est une porte d'entrée pour les programmes. Au lieu de renvoyer une page, elle renvoie des données en JSON, que votre JavaScript affiche comme il veut."),
        ("Les méthodes HTTP", "GET pour lire, POST pour créer, PUT ou PATCH pour modifier, DELETE pour supprimer. Une même adresse, par exemple slash api slash taches, fait des choses différentes selon la méthode."),
        ("Les codes de réponse", "200 tout va bien, 201 créé, 400 la demande est mal formée, 401 pas connecté, 403 interdit, 404 introuvable, 500 erreur du serveur. Renvoyez toujours le bon code : le front s'en sert pour réagir."),
        ("Valider ce qui arrive", "Ne faites jamais confiance aux données reçues. Vérifiez qu'elles existent, qu'elles ont le bon type et la bonne longueur, et renvoyez une erreur 400 sinon."),
        ("Tester votre API", "Testez avec curl dans le terminal, ou avec l'extension Thunder Client de VS Code. Une API bien testée, c'est un front qui ne plante pas."),
    ],
    ("python", """
from flask import Flask, request, jsonify, abort

app = Flask(__name__)
taches = []   # remplacé par Supabase dans la leçon suivante

@app.get("/api/taches")
def lister():
    return jsonify(taches)

@app.post("/api/taches")
def creer():
    data = request.get_json(silent=True) or {}
    titre = str(data.get("titre", "")).strip()
    if not 1 <= len(titre) <= 200:
        return jsonify(error="titre requis (1 à 200 caractères)"), 400
    tache = {"id": len(taches) + 1, "titre": titre, "faite": False}
    taches.append(tache)
    return jsonify(tache), 201

@app.delete("/api/taches/<int:tache_id>")
def supprimer(tache_id):
    for t in taches:
        if t["id"] == tache_id:
            taches.remove(t)
            return "", 204
    abort(404)

# curl -X POST localhost:5000/api/taches -H "Content-Type: application/json" -d '{"titre":"Lancer mon SaaS"}'
"""),
    "Complétez l'API avec une route PATCH /api/taches/<id> qui coche ou décoche une tâche.")

lesson("intermediaire", 4, "supabase-tables", "Supabase : base de données et tables", 18,
    "Créer son projet Supabase, ses tables, et les lire depuis Python.",
    [
        ("Supabase, c'est quoi ?", "Supabase vous donne en quelques clics une vraie base de données Postgres, un système de comptes utilisateurs, du stockage de fichiers et une API automatique. Le plan gratuit suffit pour démarrer."),
        ("Créer le projet", "Sur supabase point com, créez un projet, choisissez la région Europe, et notez bien le mot de passe de la base. Dans Project Settings puis API, vous trouverez l'URL du projet et vos clés."),
        ("Une table = un tableau", "Une table est un tableau avec des colonnes typées : texte, nombre, date, vrai-faux. Chaque ligne a un identifiant unique appelé clé primaire. Créez vos tables dans Table Editor ou, mieux, avec du SQL dans le SQL Editor."),
        ("Les relations", "Une table peut pointer vers une autre avec une clé étrangère. Notre table purchases pointe vers les utilisateurs : chaque achat appartient à un utilisateur. Si l'utilisateur est supprimé, ses achats aussi."),
        ("Lire et écrire depuis Python", "Supabase expose chaque table en API REST. Depuis Python, une simple requête avec la bibliothèque requests suffit, en envoyant votre clé dans les en-têtes. C'est ce que fait le serveur de cette plateforme."),
    ],
    ("sql", """
-- SQL Editor de Supabase
create table public.taches (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  titre       text not null check (char_length(titre) between 1 and 200),
  faite       boolean not null default false,
  created_at  timestamptz not null default now()
);

-- Python : lire les tâches via l'API REST de Supabase
-- import os, requests
-- url = os.environ["SUPABASE_URL"] + "/rest/v1/taches?select=*&order=created_at.desc"
-- key = os.environ["SUPABASE_SERVICE_ROLE_KEY"]
-- rep = requests.get(url, headers={"apikey": key, "Authorization": f"Bearer {key}"})
-- print(rep.json())
"""),
    "Créez votre projet Supabase, exécutez le script supabase/schema.sql de la plateforme, puis ajoutez une ligne à la main dans la table levels.")

lesson("intermediaire", 5, "auth-supabase", "Connexion des utilisateurs avec Supabase Auth", 17,
    "Inscription, connexion et vérification de l'utilisateur côté serveur.",
    [
        ("Ne codez pas vos mots de passe vous-même", "Stocker des mots de passe est risqué. Supabase Auth le fait pour vous : inscription, connexion, lien magique par e-mail, Google, réinitialisation. Les mots de passe ne passent jamais par votre code."),
        ("Côté navigateur : supabase-js", "Dans la page, la bibliothèque supabase-js utilise l'URL du projet et la clé anon, qui est publique. signUp crée un compte, signInWithPassword connecte. L'utilisateur reçoit un jeton appelé JWT."),
        ("Le jeton JWT", "Le JWT est un badge signé. À chaque appel à votre API, le navigateur l'envoie dans l'en-tête Authorization Bearer. Il expire au bout d'une heure et supabase-js le renouvelle automatiquement."),
        ("Côté serveur : vérifier le badge", "Votre serveur Python ne croit jamais le navigateur sur parole. Il envoie le jeton à Supabase sur l'adresse auth v1 user, qui répond avec l'identité réelle de l'utilisateur, ou une erreur."),
        ("Configurer les adresses", "Dans Supabase, Authentication puis URL Configuration, indiquez l'adresse de votre site Render comme Site URL. Sinon les e-mails de confirmation renverront vers localhost."),
    ],
    ("python", """
import os, requests
from functools import wraps
from flask import request, jsonify, g

SUPABASE_URL = os.environ["SUPABASE_URL"]
ANON_KEY = os.environ["SUPABASE_ANON_KEY"]

def utilisateur_courant():
    auth = request.headers.get("Authorization", "")
    if not auth.startswith("Bearer "):
        return None
    rep = requests.get(f"{SUPABASE_URL}/auth/v1/user",
                       headers={"apikey": ANON_KEY, "Authorization": auth},
                       timeout=5)
    return rep.json() if rep.ok else None

def connexion_requise(f):
    @wraps(f)
    def wrapper(*a, **kw):
        g.user = utilisateur_courant()
        if not g.user:
            return jsonify(error="connexion requise"), 401
        return f(*a, **kw)
    return wrapper
"""),
    "Protégez votre route GET /api/taches avec @connexion_requise et ne renvoyez que les tâches dont user_id correspond à g.user['id'].")

lesson("intermediaire", 6, "cles-api-env", "Clés API et variables d'environnement", 12,
    "Où ranger ses secrets, quelle clé va où, et comment ne jamais les divulguer.",
    [
        ("Une clé API, c'est un mot de passe", "Une clé API prouve à un service que c'est bien vous. Avec votre clé secrète Stripe, n'importe qui pourrait rembourser vos clients. Elle se protège comme le code de votre carte bancaire."),
        ("Publique ou secrète ?", "La clé anon de Supabase et la clé publishable de Stripe peuvent aller dans le navigateur. La clé service_role de Supabase, la clé secrète Stripe et le secret du webhook restent uniquement sur le serveur. Jamais dans le HTML, jamais sur GitHub."),
        ("Le fichier .env", "En local, on range les secrets dans un fichier point env, chargé par python-dotenv. Ce fichier est listé dans point gitignore pour ne jamais partir sur GitHub. On partage seulement un point env point example, sans les vraies valeurs."),
        ("En production : les variables Render", "Sur Render, on colle les secrets dans l'onglet Environment du service. Le code les lit avec os point environ, exactement comme en local. Rien ne change dans le code."),
        ("Une clé a fuité ? Réagissez", "Si une clé secrète apparaît sur GitHub ou dans une capture d'écran, régénérez-la immédiatement dans le tableau de bord du service, puis mettez à jour Render. Supprimer le commit ne suffit pas."),
    ],
    ("bash", """
# .env  (local uniquement — listé dans .gitignore)
SUPABASE_URL=https://abcd1234.supabase.co
SUPABASE_ANON_KEY=eyJ...            # publique : OK dans le navigateur
SUPABASE_SERVICE_ROLE_KEY=eyJ...    # SECRÈTE : serveur uniquement
STRIPE_SECRET_KEY=sk_test_...       # SECRÈTE
STRIPE_WEBHOOK_SECRET=whsec_...     # SECRÈTE

# Python
# from dotenv import load_dotenv; load_dotenv()
# import os
# cle = os.environ["STRIPE_SECRET_KEY"]   # plante clairement si absente
"""),
    "Déplacez toutes les clés de votre projet dans un fichier .env, ajoutez .env au .gitignore et créez un .env.example sans valeurs.")

# ───────────────────────────────── PALIER 3 · EXPERT ───────────────────────────
lesson("expert", 1, "architecture-saas", "Architecture SaaS et sécurité des données (RLS)", 16,
    "Plusieurs clients, une seule base : comment isoler les données de chacun.",
    [
        ("Multi-tenant", "Un SaaS sert des centaines de clients avec une seule application et une seule base. On appelle ça multi-tenant. Le défi numéro un : qu'un client ne voie jamais les données d'un autre."),
        ("Row Level Security", "Supabase utilise la Row Level Security de Postgres. On écrit des règles appelées policies directement dans la base : un utilisateur ne peut lire que les lignes où user_id égale son propre identifiant. Même en cas de bug dans le code, la base protège."),
        ("Activez RLS sur toutes les tables", "Une table sans RLS est lisible par quiconque possède la clé anon, donc par tout le monde. Règle d'or : enable row level security sur chaque table, puis ajoutez uniquement les règles nécessaires."),
        ("La clé service_role contourne tout", "La clé service_role ignore les règles RLS. C'est pratique pour le serveur, par exemple pour enregistrer un achat depuis le webhook Stripe. C'est aussi pourquoi elle ne doit jamais quitter le serveur."),
        ("Le schéma de cette plateforme", "Ici : levels, les paliers, lisibles par tous. lessons, le contenu, lisible seulement par le serveur qui vérifie l'achat. purchases et progress, lisibles seulement par leur propriétaire. Copiez ce modèle pour vos propres SaaS."),
    ],
    ("sql", """
alter table public.purchases enable row level security;

-- Chaque utilisateur lit uniquement SES achats
create policy "lire mes achats"
  on public.purchases for select
  to authenticated
  using ( auth.uid() = user_id );

-- Aucune policy insert : seuls le serveur (service_role)
-- et donc le webhook Stripe peuvent créer un achat.

alter table public.progress enable row level security;
create policy "gérer ma progression"
  on public.progress for all
  to authenticated
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );
"""),
    "Activez RLS sur votre table taches et écrivez les policies pour que chaque utilisateur lise, crée et supprime uniquement ses propres tâches.",
    free=True)

lesson("expert", 2, "stripe-liens-paiement", "Stripe : produits, prix et liens de paiement", 15,
    "Encaisser vos premières ventes sans écrire de page de paiement.",
    [
        ("Pourquoi Stripe", "Stripe gère la carte bancaire, Apple Pay, la TVA, les factures et la sécurité bancaire. Vous ne touchez jamais aux numéros de carte. Créez un compte, et restez en mode test tant que tout n'est pas validé."),
        ("Produit et prix", "Dans le tableau de bord, Catalogue de produits : créez un produit par palier, Débutant, Intermédiaire, Expert, plus un Pack complet. Donnez à chacun un prix, en paiement unique ou en abonnement mensuel."),
        ("Le lien de paiement", "Pour chaque produit, créez un Payment Link. Stripe vous donne une adresse du type buy point stripe point com. Dans les options, après le paiement, choisissez de rediriger vers votre site, sur la page merci."),
        ("Relier le paiement au bon utilisateur", "Astuce clé : on ajoute à la fin du lien client_reference_id égal l'identifiant Supabase de l'utilisateur, et prefilled_email pour pré-remplir son e-mail. Ainsi le webhook saura exactement qui a payé."),
        ("Tester sans payer", "En mode test, utilisez la carte 4242 4242 4242 4242, une date future et n'importe quel code. Quand tout fonctionne, activez votre compte, recréez les liens en mode live et remplacez-les sur Render."),
    ],
    ("javascript", """
// Dans la page : construire le lien de paiement de l'utilisateur connecté
const LIENS = {
  debutant:      "https://buy.stripe.com/test_XXXXXXXX",
  intermediaire: "https://buy.stripe.com/test_YYYYYYYY",
  expert:        "https://buy.stripe.com/test_ZZZZZZZZ",
  pack:          "https://buy.stripe.com/test_PPPPPPPP",
};

function lienPaiement(palier, user) {
  const url = new URL(LIENS[palier]);
  url.searchParams.set("client_reference_id", user.id);
  url.searchParams.set("prefilled_email", user.email);
  return url.toString();
}

// <a href="..."> Acheter le palier Expert </a>
"""),
    "Créez dans Stripe (mode test) les 4 produits et leurs liens de paiement, avec redirection vers https://VOTRE-APP.onrender.com/#merci.")

lesson("expert", 3, "webhooks-stripe", "Webhooks Stripe : débloquer l'accès automatiquement", 18,
    "Le moment magique : le client paie, l'accès s'ouvre tout seul.",
    [
        ("Pourquoi un webhook", "On ne peut pas se fier à la redirection après paiement : le client peut fermer l'onglet. Stripe appelle donc directement votre serveur sur une adresse dédiée, le webhook, pour dire : ce paiement est réussi."),
        ("Créer le point de terminaison", "Dans Stripe, Développeurs puis Webhooks, ajoutez l'adresse https votre app point onrender point com slash webhook slash stripe, et l'événement checkout point session point completed. Stripe vous donne un secret qui commence par whsec."),
        ("Vérifier la signature", "N'importe qui pourrait appeler votre webhook pour se donner un accès gratuit. Stripe signe chaque appel ; votre serveur vérifie la signature avec le secret whsec. Sans signature valide, réponse 400 et rien ne se passe."),
        ("Enregistrer l'achat", "Le webhook lit client_reference_id pour savoir qui a payé, et le lien de paiement utilisé pour savoir quel palier. Il insère une ligne dans la table purchases avec la clé service_role. L'accès est ouvert."),
        ("Tester en local", "Installez la Stripe CLI, puis stripe listen tiret tiret forward-to localhost cinq mille slash webhook slash stripe. Faites un paiement test et regardez l'achat apparaître dans Supabase."),
    ],
    ("python", """
import stripe
from flask import request, jsonify

stripe.api_key = os.environ["STRIPE_SECRET_KEY"]
WEBHOOK_SECRET = os.environ["STRIPE_WEBHOOK_SECRET"]

@app.post("/webhook/stripe")
def webhook_stripe():
    payload = request.get_data()
    signature = request.headers.get("Stripe-Signature", "")
    try:
        event = stripe.Webhook.construct_event(payload, signature, WEBHOOK_SECRET)
    except (ValueError, stripe.error.SignatureVerificationError):
        return jsonify(error="signature invalide"), 400

    if event["type"] == "checkout.session.completed":
        session = event["data"]["object"]
        user_id = session.get("client_reference_id")
        palier = PALIER_PAR_LIEN.get(session.get("payment_link"))
        if user_id and palier and session.get("payment_status") == "paid":
            enregistrer_achat(user_id, palier, session["id"],
                              session.get("amount_total"), session.get("currency"))
    return jsonify(received=True)
"""),
    "Avec la Stripe CLI, déclenchez un paiement test et vérifiez qu'une ligne apparaît dans la table purchases de Supabase.")

lesson("expert", 4, "deployer-render", "Mettre en ligne sur Render", 16,
    "De votre ordinateur à une vraie adresse en ligne, avec déploiement automatique.",
    [
        ("Render, l'hébergeur simple", "Render héberge votre application Python sans gérer de serveur. Vous connectez votre dépôt GitHub, et à chaque git push, Render reconstruit et remet en ligne automatiquement."),
        ("Le fichier render.yaml", "render.yaml décrit votre service : son nom, le langage, la commande d'installation pip install tiret r requirements point txt, et la commande de démarrage gunicorn app deux points app. C'est un Blueprint : un clic et tout est créé."),
        ("Les variables d'environnement", "Dans l'onglet Environment, ajoutez SUPABASE_URL, les deux clés Supabase, la clé secrète Stripe, le secret du webhook, et les identifiants de vos liens de paiement. Le fichier point env, lui, ne part jamais en ligne."),
        ("Les logs, vos meilleurs amis", "Si quelque chose ne marche pas, ouvrez l'onglet Logs. Vous y voyez chaque requête et chaque erreur Python en direct. Quatre-vingt-dix pour cent des problèmes de mise en ligne sont une variable oubliée."),
        ("Plan gratuit et nom de domaine", "Le plan gratuit met le service en veille après quinze minutes sans visite ; le premier chargement prend alors une trentaine de secondes. Pour vendre, passez au plan payant le moins cher, et ajoutez votre domaine dans Settings puis Custom Domains."),
    ],
    ("yaml", """
# render.yaml — à la racine du dépôt
services:
  - type: web
    name: academie-saas
    runtime: python
    plan: starter            # 'free' pour tester
    region: frankfurt
    buildCommand: pip install -r requirements.txt
    startCommand: gunicorn app:app --workers 2 --timeout 60
    healthCheckPath: /healthz
    envVars:
      - key: PYTHON_VERSION
        value: 3.12.7
      - key: SUPABASE_URL
        sync: false          # à saisir dans le tableau de bord
      - key: SUPABASE_ANON_KEY
        sync: false
      - key: SUPABASE_SERVICE_ROLE_KEY
        sync: false
      - key: STRIPE_SECRET_KEY
        sync: false
      - key: STRIPE_WEBHOOK_SECRET
        sync: false
"""),
    "Déployez votre projet sur Render via New > Blueprint, renseignez les variables, puis ouvrez /healthz sur votre adresse onrender.com.")

lesson("expert", 5, "securite-production", "Sécurité et fiabilité en production", 15,
    "La check-list avant d'accepter de l'argent de vrais clients.",
    [
        ("HTTPS partout", "Render fournit le HTTPS automatiquement. Ne servez jamais de formulaire de connexion en HTTP. Dans Supabase et Stripe, n'utilisez que des adresses en https."),
        ("Ne jamais faire confiance au navigateur", "Tout ce qui vient du navigateur peut être falsifié. L'accès à une leçon payante se décide sur le serveur, après vérification du jeton et de l'achat. Masquer un bouton en CSS n'est pas une protection."),
        ("Limiter les abus", "Ajoutez une limite de requêtes sur les routes sensibles, comme la connexion, avec Flask-Limiter. Et configurez des en-têtes de sécurité : interdiction d'intégrer votre site dans une iframe, politique de contenu stricte."),
        ("Surveiller", "Branchez un outil d'alerte d'erreurs comme Sentry, et une sonde de disponibilité sur slash healthz. Vous voulez savoir qu'il y a un problème avant vos clients."),
        ("Sauvegardes et RGPD", "Activez les sauvegardes de la base dans Supabase. Côté RGPD : mentions légales, politique de confidentialité, conditions générales de vente, et un moyen pour l'utilisateur de supprimer son compte."),
    ],
    ("python", """
# pip install flask-limiter
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

limiter = Limiter(get_remote_address, app=app, default_limits=["300 per hour"])

@app.after_request
def entetes_securite(rep):
    rep.headers["X-Content-Type-Options"] = "nosniff"
    rep.headers["X-Frame-Options"] = "DENY"
    rep.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    rep.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
    return rep

@app.post("/api/contact")
@limiter.limit("5 per minute")
def contact():
    ...
"""),
    "Passez la check-list sur votre projet : HTTPS, RLS activé partout, aucune clé secrète dans le front, limite de requêtes, page de mentions légales.")

lesson("expert", 6, "lancer-vendre", "Lancer, vendre et faire grandir son SaaS", 14,
    "Domaine, e-mails, prix, premiers clients et indicateurs à suivre.",
    [
        ("Votre domaine et vos e-mails", "Achetez un nom de domaine, branchez-le sur Render, et configurez un service d'envoi d'e-mails comme Resend ou Brevo dans Supabase, Authentication puis SMTP. Vos e-mails de connexion partiront de votre propre adresse."),
        ("Fixer son prix", "Le prix vient de la valeur pour le client, pas du temps passé. Proposez trois offres : la moyenne sera la plus choisie. Ici : quatre paliers et un pack qui revient moins cher que les paliers achetés séparément."),
        ("Les premiers clients", "Vos dix premiers clients viennent de conversations, pas de publicité. Offrez la première leçon de chaque palier, partagez du contenu utile sur LinkedIn ou YouTube, et demandez un retour à chaque acheteur."),
        ("Les chiffres à suivre", "Suivez le nombre de visiteurs, le taux de conversion vers un achat, le revenu mensuel, et le taux de complétion des leçons. Un élève qui termine est un élève qui recommande."),
        ("Et maintenant ?", "Vous avez toutes les briques : HTML, CSS, JavaScript, Python, Flask, Supabase, Stripe et Render. Cette plateforme elle-même est votre projet de fin de parcours : étudiez son code, modifiez-la, et lancez la vôtre."),
    ],
    ("text", """
CHECK-LIST DE LANCEMENT
[ ] Nom de domaine branché sur Render (Settings > Custom Domains)
[ ] Site URL + Redirect URLs mis à jour dans Supabase Auth
[ ] SMTP personnalisé (Resend / Brevo) dans Supabase
[ ] Stripe en mode LIVE : produits + liens recréés, variables Render mises à jour
[ ] Webhook LIVE créé, nouveau whsec_ dans Render
[ ] Paiement réel de 1 € testé puis remboursé
[ ] Mentions légales, CGV, confidentialité en ligne
[ ] Première leçon gratuite de chaque palier visible sans compte
[ ] Sauvegardes Supabase activées, alerte d'erreurs branchée
"""),
    "Rédigez votre propre check-list de lancement et fixez une date. Partagez votre page d'accueil à 5 personnes de votre cible et notez leurs réactions.")


# ─────────────────────────── PALIER 4 · ALLER PLUS LOIN ────────────────────────
lesson("avance", 1, "choisir-hebergeur", "Render, Netlify, Vercel, AWS : lequel choisir ?", 12,
    "Comprendre les grandes familles d'hébergement et choisir sans se tromper.",
    [
        ("Trois familles d'hébergeurs", "Il existe trois grandes familles. Les hébergeurs de sites statiques et de fonctions, comme Netlify et Vercel. Les plateformes d'applications, comme Render, qui font tourner un vrai serveur Python en continu. Et les géants du cloud, comme AWS, qui proposent des centaines de briques à assembler."),
        ("Site statique ou serveur ?", "Un site statique, ce sont des fichiers HTML, CSS et JavaScript envoyés tels quels. Netlify et Vercel excellent là-dessus, gratuitement et très vite. Mais un serveur Flask qui tourne en permanence, avec une base de données et des webhooks, c'est le terrain de Render ou d'AWS."),
        ("La bonne règle pour débuter", "Pour un premier SaaS en Python : tout sur Render, c'est le plus simple. Pour un site vitrine ou un front en JavaScript : Netlify ou Vercel. AWS, quand vous avez beaucoup de clients, des besoins précis, ou une équipe."),
        ("Le duo gagnant", "Une architecture très courante : le site vitrine et le front sur Netlify, l'API Python sur Render, la base sur Supabase. Netlify redirige les appels slash api vers Render. Chaque outil fait ce qu'il fait de mieux."),
        ("Penser au coût", "Netlify, Vercel et Render ont des plans gratuits généreux. AWS facture à l'usage : c'est très économique à grande échelle, mais une erreur de configuration peut coûter cher. Sur AWS, activez toujours une alerte de budget dès le premier jour."),
    ],
    ("text", """
                 Site statique   Serveur Python   Base de données   Difficulté
Netlify          ★★★ excellent   ✖ (fonctions JS)  ✖ (externe)       facile
Vercel           ★★★ excellent   ~ (fonctions)     ✖ (externe)       facile
Render           ★★  bon         ★★★ excellent     ★★ Postgres       facile
AWS              ★★★ (S3)        ★★★ (tout)        ★★★ (RDS)         avancée
Supabase         —               —                 ★★★ + Auth        facile

Premier SaaS Python  →  Render + Supabase (+ Netlify pour la vitrine)
"""),
    "Pour votre projet, notez ce qui est statique et ce qui demande un serveur, puis choisissez l'hébergeur de chaque partie en justifiant en une phrase.",
    free=True)

lesson("avance", 2, "netlify", "Netlify : site statique, fonctions et proxy vers votre API", 15,
    "Mettre un front en ligne sur Netlify et le relier à votre API Python sur Render.",
    [
        ("Netlify en deux minutes", "Netlify met en ligne un site statique depuis GitHub. Vous connectez le dépôt, vous indiquez le dossier à publier, et chaque git push redéploie le site. HTTPS, nom de domaine et réseau mondial sont inclus."),
        ("Le fichier netlify.toml", "netlify point toml, à la racine du dépôt, décrit la commande de construction, le dossier à publier et les redirections. C'est l'équivalent du render point yaml pour Netlify."),
        ("Netlify ne fait pas tourner Flask", "Attention : Netlify n'exécute pas de serveur Python en continu. Ses fonctions, appelées Netlify Functions, s'écrivent en JavaScript, TypeScript ou Go. Votre API Flask reste donc sur Render."),
        ("Le proxy : la redirection magique", "Avec une règle de redirection, tout appel à slash api sur votre site Netlify est transmis à votre serveur Render. Le navigateur croit parler au même site : pas de problème de CORS, et votre front utilise simplement fetch slash api."),
        ("Les pièges classiques", "Une application d'une seule page affiche une erreur 404 quand on rafraîchit ? Ajoutez une règle qui renvoie index point html. Une variable d'environnement manque ? Elle se règle dans Site configuration puis Environment variables, et il faut redéployer."),
    ],
    ("toml", """
# netlify.toml — à la racine du dépôt du front
[build]
  publish = "static"          # dossier contenant index.html
  command = ""                # rien à construire pour du HTML pur

# 1) Proxy : /api/* et le webhook partent vers l'API Python sur Render
[[redirects]]
  from = "/api/*"
  to = "https://academie-saas.onrender.com/api/:splat"
  status = 200
  force = true

# 2) Application d'une seule page : toujours renvoyer index.html
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
"""),
    "Déployez le dossier static de la plateforme sur Netlify avec ce netlify.toml, puis vérifiez que le catalogue se charge via le proxy /api.")

lesson("avance", 3, "aws-bases", "AWS : les services essentiels et la sécurité du compte", 16,
    "S'y retrouver dans AWS : les 6 services à connaître et les réglages indispensables.",
    [
        ("AWS, le géant du cloud", "Amazon Web Services loue des serveurs, du stockage, des bases de données et des centaines d'autres services. Netflix ou Airbnb y tournent. C'est puissant, mais c'est une boîte à outils, pas une solution clés en main."),
        ("Les 6 services à connaître", "S3 stocke des fichiers, comme vos vidéos de cours. CloudFront les diffuse vite partout dans le monde. EC2 loue un serveur complet. App Runner fait tourner une application web depuis une image Docker, comme Render. RDS héberge une base Postgres. Lambda exécute une fonction à la demande."),
        ("Sécuriser le compte dès le premier jour", "Activez la double authentification sur le compte racine, puis ne l'utilisez plus. Créez un utilisateur avec IAM pour travailler au quotidien, avec seulement les droits nécessaires. C'est la règle du moindre privilège."),
        ("Les clés AWS", "Les clés d'accès AWS, une Access Key ID et une Secret Access Key, donnent le contrôle de votre compte. Une clé publiée sur GitHub est exploitée en quelques minutes pour miner de la cryptomonnaie à vos frais. Elles vont uniquement dans les variables d'environnement du serveur."),
        ("L'alerte de budget", "Dans Billing puis Budgets, créez un budget mensuel, par exemple dix euros, avec une alerte par e-mail. C'est votre ceinture de sécurité contre les mauvaises surprises sur la facture."),
    ],
    ("python", """
# Envoyer une vidéo de cours sur S3 et générer un lien temporaire
# pip install boto3     — clés dans les variables d'environnement :
# AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_DEFAULT_REGION=eu-west-3 (Paris)
import boto3

s3 = boto3.client("s3")
BUCKET = "academie-videos"          # bucket PRIVÉ (accès public bloqué)

s3.upload_file("lecon-01.mp4", BUCKET, "debutant/lecon-01.mp4",
               ExtraArgs={"ContentType": "video/mp4"})

# Lien valable 1 heure, à générer côté serveur APRÈS avoir vérifié l'achat
url = s3.generate_presigned_url(
    "get_object",
    Params={"Bucket": BUCKET, "Key": "debutant/lecon-01.mp4"},
    ExpiresIn=3600,
)
print(url)
"""),
    "Créez un compte AWS, activez la double authentification, créez un utilisateur IAM et un budget de 10 € avec alerte e-mail.")

lesson("avance", 4, "docker", "Docker : emballer son application pour la déployer partout", 15,
    "Créer une image Docker de votre application Flask et la lancer n'importe où.",
    [
        ("Le problème que Docker résout", "Ça marche sur mon ordinateur, mais pas sur le serveur : c'est le problème classique. Docker emballe votre code, Python, les bibliothèques et les réglages dans une boîte appelée image. Cette boîte fonctionne de la même façon partout."),
        ("Image et conteneur", "L'image est la recette figée, construite à partir d'un fichier Dockerfile. Le conteneur est l'image en train de tourner. Une même image peut lancer plusieurs conteneurs, sur votre ordinateur, sur Render, sur AWS App Runner ou ailleurs."),
        ("Le Dockerfile ligne par ligne", "FROM choisit l'image de départ, ici Python. WORKDIR définit le dossier de travail. COPY copie les fichiers. RUN installe les dépendances. CMD indique la commande de démarrage, gunicorn. On copie requirements point txt en premier pour profiter du cache et accélérer les reconstructions."),
        ("Construire et lancer", "docker build construit l'image, docker run la lance. Le paramètre tiret p relie un port de votre ordinateur à celui du conteneur. Les secrets se passent avec tiret tiret env-file, jamais écrits dans le Dockerfile."),
        ("Le piège du 0.0.0.0", "Dans un conteneur, le serveur doit écouter sur 0.0.0.0 et non sur localhost, sinon il est injoignable depuis l'extérieur. Gunicorn avec tiret b 0.0.0.0 règle le problème. Ajoutez aussi un fichier .dockerignore pour ne pas embarquer venv ni .env."),
    ],
    ("dockerfile", """
# Dockerfile — à la racine du projet
FROM python:3.12-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .
ENV PORT=8000
CMD gunicorn app:app -b 0.0.0.0:${PORT} --workers 2 --timeout 60

# .dockerignore :  venv/  .env  __pycache__/  .git/  dist/
#
# Terminal :
#   docker build -t academie-saas .
#   docker run -p 8000:8000 --env-file .env academie-saas
#   → http://localhost:8000
"""),
    "Ajoutez ce Dockerfile à la plateforme, construisez l'image et lancez-la en local avec votre fichier .env.")

lesson("avance", 5, "emails-auto", "E-mails automatiques : bienvenue, reçus, relances", 13,
    "Envoyer des e-mails depuis Python avec Resend et éviter le dossier spam.",
    [
        ("Pourquoi des e-mails automatiques", "Un e-mail de bienvenue après l'achat, un rappel quand l'élève n'a pas avancé depuis une semaine, un message de félicitations à la fin d'un palier : ces e-mails augmentent fortement le taux de complétion et les ventes."),
        ("Utiliser un service d'envoi", "N'envoyez jamais d'e-mails depuis votre propre serveur : ils finiraient en spam. Utilisez un service spécialisé comme Resend, Brevo ou Postmark. Vous obtenez une clé API à mettre dans les variables d'environnement."),
        ("Vérifier son domaine", "Le service vous donne des enregistrements DNS à ajouter chez votre registrar : SPF, DKIM et DMARC. Ils prouvent que les e-mails viennent bien de vous. Sans eux, Gmail et Outlook les classent en spam."),
        ("Envoyer depuis le webhook", "Le meilleur moment pour l'e-mail de bienvenue, c'est dans le webhook Stripe, juste après avoir enregistré l'achat. Une seule requête HTTP suffit, comme le montre le code de la leçon."),
        ("Les règles à respecter", "Les e-mails liés à un achat sont autorisés. Pour les newsletters et les relances commerciales, il faut le consentement de l'élève et un lien de désinscription dans chaque message : c'est le RGPD."),
    ],
    ("python", """
import os, requests

def envoyer_email(destinataire, sujet, html):
    rep = requests.post(
        "https://api.resend.com/emails",
        headers={"Authorization": f"Bearer {os.environ['RESEND_API_KEY']}"},
        json={
            "from": "Académie SaaS <bonjour@mon-domaine.fr>",  # domaine vérifié
            "to": [destinataire],
            "subject": sujet,
            "html": html,
        },
        timeout=10,
    )
    rep.raise_for_status()

# Dans le webhook Stripe, après enregistrer_achat(...) :
# envoyer_email(email, "Bienvenue dans le palier Expert 🎉",
#     "<h1>Merci !</h1><p>Votre accès est ouvert : "
#     "<a href='https://mon-domaine.fr/#parcours'>commencer</a>.</p>")
"""),
    "Créez un compte Resend, vérifiez un domaine (ou utilisez l'adresse de test), puis envoyez-vous un e-mail de bienvenue depuis Python.")

lesson("avance", 6, "abonnements-stripe", "Abonnements mensuels et portail client Stripe", 16,
    "Passer du paiement unique à l'abonnement, sans perdre le contrôle des accès.",
    [
        ("Paiement unique ou abonnement ?", "Le paiement unique est simple et rassurant pour une formation. L'abonnement crée un revenu récurrent, idéal pour un logiciel qu'on utilise chaque mois. Beaucoup de SaaS proposent les deux : mensuel, et annuel avec deux mois offerts."),
        ("Créer un prix récurrent", "Dans Stripe, sur le produit, ajoutez un prix Récurrent, mensuel ou annuel, puis créez un lien de paiement avec ce prix. Le client est prélevé automatiquement chaque mois."),
        ("Les événements à écouter", "Avec un abonnement, il ne suffit plus d'écouter le paiement initial. customer point subscription point updated signale un changement d'offre ou un impayé. customer point subscription point deleted signale la fin de l'abonnement : il faut alors retirer l'accès."),
        ("Une table subscriptions", "On enregistre dans Supabase l'identifiant client Stripe, l'identifiant d'abonnement, le statut et la date de fin de période. L'accès est ouvert tant que le statut est active ou trialing."),
        ("Le portail client", "Le portail client Stripe permet à l'abonné de changer de carte, de télécharger ses factures ou de résilier, sans vous écrire. Une seule ligne de code crée le lien vers ce portail."),
    ],
    ("python", """
# Webhook : suivre l'état des abonnements
if event["type"] in ("customer.subscription.created",
                     "customer.subscription.updated",
                     "customer.subscription.deleted"):
    sub = event["data"]["object"]
    sb("POST", "subscriptions?on_conflict=stripe_subscription_id",
       json={"stripe_subscription_id": sub["id"],
             "stripe_customer_id": sub["customer"],
             "status": sub["status"],            # active, past_due, canceled...
             "current_period_end": sub["current_period_end"]},
       headers={"Prefer": "resolution=merge-duplicates"})

# Bouton « Gérer mon abonnement » : lien vers le portail client Stripe
@app.post("/api/portail")
@login_required
def portail():
    customer_id = trouver_customer_id(g.user["id"])
    session = stripe.billing_portal.Session.create(
        customer=customer_id, return_url="https://mon-domaine.fr/#compte")
    return jsonify(url=session.url)
"""),
    "Créez un prix mensuel en mode test, abonnez-vous avec la carte 4242, puis résiliez depuis le portail client et observez les événements reçus.")

lesson("avance", 7, "suivi-erreurs", "Suivre son SaaS : erreurs, statistiques, sauvegardes", 12,
    "Savoir ce qui se passe dans votre application avant que vos clients ne vous le disent.",
    [
        ("Voir les erreurs en direct", "Sentry capture chaque erreur Python en production, avec la ligne de code, l'utilisateur concerné et le contexte. Vous recevez une alerte par e-mail. Il suffit de trois lignes dans app point py."),
        ("Mesurer les visites sans espionner", "Plausible ou Umami mesurent les visites, les pages vues et les sources de trafic, sans cookies ni bandeau de consentement. Vous voyez quelles pages convertissent en achats."),
        ("Surveiller la disponibilité", "Un service comme UptimeRobot visite votre page slash healthz toutes les cinq minutes et vous prévient si le site tombe. Sur le plan gratuit de Render, cela évite aussi une partie des mises en veille."),
        ("Les sauvegardes", "Supabase sauvegarde la base chaque jour sur les plans payants. Faites aussi un export manuel avant chaque grosse modification. Une sauvegarde qu'on n'a jamais testée n'est pas une sauvegarde : essayez une restauration une fois."),
        ("Les chiffres de la semaine", "Chaque lundi, regardez cinq chiffres : visiteurs, inscriptions, ventes, chiffre d'affaires et nombre d'erreurs. Notez-les dans un tableau : la tendance compte plus que le chiffre du jour."),
    ],
    ("python", """
# pip install "sentry-sdk[flask]"   — DSN fourni par sentry.io
import os, sentry_sdk

if os.getenv("SENTRY_DSN"):
    sentry_sdk.init(
        dsn=os.environ["SENTRY_DSN"],
        traces_sample_rate=0.1,      # 10 % des requêtes mesurées
        send_default_pii=False,      # pas de données personnelles
    )

# Statistiques sans cookies (Plausible) : une ligne dans <head> de index.html
# <script defer data-domain="mon-domaine.fr" src="https://plausible.io/js/script.js"></script>
"""),
    "Créez un compte Sentry gratuit, ajoutez le DSN sur Render, puis provoquez une erreur volontaire et vérifiez que l'alerte arrive.")

lesson("avance", 8, "ia-dans-saas", "Ajouter l'intelligence artificielle à son SaaS", 16,
    "Appeler une API d'IA depuis Flask, maîtriser les coûts et protéger sa clé.",
    [
        ("Ce que l'IA apporte à un SaaS", "Un assistant qui répond aux questions des élèves, la correction automatique d'exercices, la génération de résumés ou de quiz : une API d'intelligence artificielle ajoute ces fonctions en quelques lignes de code."),
        ("Le principe d'une API d'IA", "Votre serveur envoie un message au modèle, par exemple Claude d'Anthropic, et reçoit une réponse en texte. Vous payez au volume de texte traité, compté en tokens. Une question courte coûte une fraction de centime."),
        ("La clé reste sur le serveur", "L'appel à l'IA se fait toujours depuis Flask, jamais depuis le navigateur. Sinon, n'importe qui pourrait copier votre clé et utiliser l'IA à vos frais. La clé va dans la variable ANTHROPIC_API_KEY sur Render."),
        ("Maîtriser les coûts", "Limitez la longueur des réponses avec max_tokens, limitez le nombre de questions par élève et par jour, et réservez l'IA aux élèves connectés. Fixez aussi une limite de dépense dans la console du fournisseur."),
        ("Donner du contexte", "Le message système décrit le rôle de l'IA : tu es le tuteur de l'Académie, tu réponds en français, simplement, à propos de la leçon en cours. Plus le contexte est précis, meilleures sont les réponses."),
    ],
    ("python", """
# pip install anthropic      — variable ANTHROPIC_API_KEY sur Render
import anthropic
from flask import request, jsonify, g

client = anthropic.Anthropic()          # lit ANTHROPIC_API_KEY

@app.post("/api/tuteur")
@login_required                          # réservé aux élèves connectés
def tuteur():
    question = str((request.get_json(silent=True) or {}).get("question", ""))[:1000]
    if not question.strip():
        return jsonify(error="question vide"), 400
    msg = client.messages.create(
        model="claude-sonnet-5-5",
        max_tokens=600,                  # plafonne le coût de chaque réponse
        system="Tu es le tuteur de l'Académie SaaS. Réponds en français, "
               "simplement, avec des exemples de code courts.",
        messages=[{"role": "user", "content": question}],
    )
    return jsonify(reponse=msg.content[0].text)
"""),
    "Créez une clé API, fixez une limite de dépense, puis ajoutez la route /api/tuteur et posez-lui une question sur la leçon Flask.")


def export():
    import sys; sys.path.insert(0, str(pathlib.Path(__file__).parent))
    import assistant
    out = {"levels": LEVELS, "pack": PACK, "lessons": L, "assistant": assistant.export()}
    p = pathlib.Path(__file__).with_name("courses.json")
    p.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    return p


if __name__ == "__main__":
    p = export()
    print(f"{len(L)} leçons écrites dans {p}")
