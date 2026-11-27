# Académie SaaS : plateforme de formation vidéo

Plateforme de vente de formations : 4 paliers (Débutant, Intermédiaire, Expert, Aller plus loin), 26 leçons vidéo sur Python, HTML et l'écosystème SaaS (Supabase, Stripe, Render, Netlify, AWS, Docker, e-mails, IA). Elle comprend les comptes élèves, la progression, le paiement par liens Stripe, le déblocage automatique par webhook, la base Supabase et le déploiement sur Render.

```
academie-saas/
├── app.py                  Serveur Python (Flask) : API, contrôle d'accès, webhook Stripe
├── static/index.html       Interface complète (accueil, parcours, lecteur vidéo, tarifs, compte)
├── content/courses.py      LE CONTENU DES COURS (à modifier ici) → génère courses.json
├── supabase/schema.sql     Tables + sécurité RLS + vue des ventes
├── scripts/seed.py         Envoie le contenu dans Supabase
├── scripts/build_demo.py   Génère dist/demo.html (démo sans serveur)
├── render.yaml             Blueprint Render (déploiement en 1 clic)
├── requirements.txt
└── .env.example            Liste de toutes les clés à renseigner
```

---

## Étape 1 · Lancer en local (5 min)

```bash
cd academie-saas
python3 -m venv venv && source venv/bin/activate      # Windows : venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
flask --app app run --debug                            # → http://localhost:5000
```
Sans clés, le site fonctionne en lecture seule : catalogue et leçons gratuites. La connexion et l'achat demandent les étapes 2 et 3.

## Étape 2 · Supabase : base de données, comptes, clés API

1. Créez un compte sur **https://supabase.com**, puis **New project** (région : Europe, Frankfurt ou Paris). Notez le mot de passe de la base.
2. **SQL Editor → New query** : collez tout le contenu de `supabase/schema.sql`, puis **Run**.
   Cela crée les tables `levels`, `lessons`, `profiles`, `purchases` et `progress`, avec la sécurité RLS déjà activée.
3. **Project Settings → API**, copiez dans `.env` :
   | Supabase | Variable | Où va-t-elle ? |
   |---|---|---|
   | Project URL | `SUPABASE_URL` | navigateur + serveur |
   | `anon` `public` key | `SUPABASE_ANON_KEY` | navigateur (publique) |
   | `service_role` key | `SUPABASE_SERVICE_ROLE_KEY` | **serveur uniquement, SECRÈTE** |
4. Envoyez le contenu des cours dans la base :
   ```bash
   python content/courses.py     # régénère courses.json
   python scripts/seed.py        # remplit levels + lessons
   ```
5. **Authentication → URL Configuration** :
   - Site URL : `http://localhost:5000` (en local), puis votre adresse Render.
   - Redirect URLs : ajoutez `http://localhost:5000/**` et `https://VOTRE-APP.onrender.com/**`.
6. (Production) **Authentication → SMTP** : branchez Resend ou Brevo pour envoyer les e-mails depuis votre domaine. Le service intégré de Supabase est limité à quelques e-mails par heure.

## Étape 3 · Stripe : produits et liens de paiement

1. Créez un compte sur **https://dashboard.stripe.com**. Restez en **mode test** au début.
2. **Catalogue de produits → + Ajouter** : créez 5 produits en paiement unique, avec les prix proposés ci-dessous (modifiables) :
   | Produit | Prix | Variable de lien |
   |---|---|---|
   | Palier Débutant | 49 € | `..._DEBUTANT` |
   | Palier Intermédiaire | 99 € | `..._INTERMEDIAIRE` |
   | Palier Expert | 199 € | `..._EXPERT` |
   | Palier Aller plus loin | 149 € | `..._AVANCE` |
   | Pack complet | 349 € | `..._PACK` |
   Si vous changez un prix, modifiez aussi `price_eur` dans `content/courses.py`, puis relancez le seed.
3. Pour chaque produit, allez dans **Liens de paiement → + Nouveau** :
   - Onglet **Après le paiement** : *Ne pas afficher de page de confirmation* → *Rediriger vers votre site* : `https://VOTRE-APP.onrender.com/#merci`
   - Une fois le lien créé, copiez :
     - son **URL** (`https://buy.stripe.com/...`) dans `STRIPE_LINK_URL_<PALIER>`
     - son **ID** (`plink_...`, visible dans l'adresse de la page du lien) dans `STRIPE_LINK_ID_<PALIER>`
4. **Développeurs → Clés API** : copiez la **clé secrète** (`sk_test_...`) dans `STRIPE_SECRET_KEY`.
5. **Développeurs → Webhooks → + Ajouter un endpoint** :
   - URL : `https://VOTRE-APP.onrender.com/webhook/stripe`
   - Événements : `checkout.session.completed` et `checkout.session.async_payment_succeeded`
   - Copiez le **secret de signature** (`whsec_...`) dans `STRIPE_WEBHOOK_SECRET`.

**Comment l'achat est relié au bon élève :** le site ajoute `?client_reference_id=<id Supabase>&prefilled_email=<email>` au lien de paiement. Le webhook lit ces infos, retrouve le palier grâce à l'ID du lien, puis écrit une ligne dans `purchases`. L'accès s'ouvre aussitôt. Si un client paie sans être connecté, l'achat est rattaché par son e-mail.

**Tester en local :**
```bash
stripe login
stripe listen --forward-to localhost:5000/webhook/stripe   # donne un whsec_ temporaire pour .env
```
Carte de test : `4242 4242 4242 4242`, n'importe quelle date future, n'importe quel code.

## Étape 4 · Mise en ligne sur Render

1. Poussez le projet sur GitHub. Le fichier `.env` est exclu par `.gitignore`, **vérifiez-le**.
   ```bash
   git init && git add . && git commit -m "Académie SaaS"
   git branch -M main && git remote add origin https://github.com/VOUS/academie-saas.git && git push -u origin main
   ```
2. Sur **https://dashboard.render.com**, cliquez **New → Blueprint**, choisissez le dépôt : `render.yaml` crée le service.
3. Renseignez toutes les variables demandées (les mêmes que dans `.env`).
4. Une fois en ligne, ouvrez `https://VOTRE-APP.onrender.com/healthz`. Vous devez voir `"supabase": true, "stripe": true`.
5. Reportez l'adresse Render dans Supabase (Site URL), dans les redirections des liens Stripe et dans le webhook Stripe.
6. Domaine personnalisé : **Settings → Custom Domains** sur Render. Mettez ensuite à jour Supabase et Stripe.

Le plan `free` de Render se met en veille après 15 minutes sans visite. Le webhook Stripe réessaie automatiquement, mais pour vendre, préférez le plan `starter`.

## Étape 5 · Les vidéos

Chaque leçon a une **vidéo-cours animée intégrée** : 5 scènes rythmées, avec narration vocale en option. Elle marche tout de suite, sans rien enregistrer.

Pour mettre **vos propres vidéos** :
1. Enregistrez chaque leçon. Le texte des scènes (`slides` dans `content/courses.py`, également affiché en « Transcription ») est votre **script de tournage**. Outils conseillés : OBS (gratuit), Loom ou ScreenFlow.
2. Hébergez-la :
   - **YouTube** en « Non répertoriée » (gratuit, mais le lien peut circuler),
   - **Vimeo** avec restriction de domaine (recommandé pour du contenu payant),
   - ou un fichier MP4 (Supabase Storage, Bunny Stream).
3. Dans Supabase, ouvrez **Table Editor → lessons**, puis collez le lien dans la colonne `video_url`. Le changement apparaît en moins d'une minute, sans redéploiement.

## Accès libre (propriétaire et testeurs)

La variable `PREVIEW_CODE` sur Render définit un code qui débloque toutes les leçons, à saisir sur `https://VOTRE-APP.onrender.com/#acces`. Videz la variable pour désactiver cet accès avant la mise en vente.

## L'assistant intégré (chatbot)

La bulle turquoise en bas à droite ouvre l'assistant. Il connaît **107 erreurs et questions fréquentes**, réparties en 17 thèmes : suivre les cours, compte et accès, HTML/CSS, JavaScript, Python, pip, Git, Flask, Supabase, clés API, Stripe, Render, Netlify, AWS, Docker, e-mails, IA et suivi.
- L'élève colle son message d'erreur ou pose sa question en langage courant : l'assistant trouve la fiche la plus proche, avec la solution, le code et des suggestions « Voir aussi ».
- Sur une leçon, il propose automatiquement les erreurs fréquentes de cette leçon (bouton « Demander à l'assistant » sous l'exercice).
- Il fonctionne sans clé API, sans coût et sans envoyer de données à un service extérieur.
- **Ajouter une question** : modifiez `content/assistant.py` (une ligne `E(...)` par fiche ; mettez les messages d'erreur exacts dans les mots-clés), puis lancez `python content/courses.py` et poussez sur GitHub.

## Étape 6 · Avant de passer en vente réelle

- [ ] Stripe en mode **live** : recréez les 5 produits et liens, le webhook live, puis mettez à jour les 12 variables Stripe sur Render.
- [ ] Faites un vrai paiement, vérifiez la ligne dans `purchases`, puis remboursez-vous.
- [ ] Ajoutez mentions légales, CGV (droit de rétractation pour le contenu numérique) et politique de confidentialité, liées dans le pied de page.
- [ ] Activez les sauvegardes Supabase et une alerte d'erreurs (Sentry).
- [ ] Suivez vos ventes dans Supabase avec la vue `ventes_par_palier`.

## Sécurité : qui voit quoi

| Élément | Où | Pourquoi c'est sûr |
|---|---|---|
| Clé `anon` Supabase | navigateur | RLS : chacun ne voit que ses données |
| Clé `service_role` | serveur Render | contourne RLS, ne quitte jamais le serveur |
| Contenu des leçons payantes | table `lessons` sans policy | servi uniquement par `/api/lessons/<id>` après vérification du JWT et de l'achat |
| Achats | écrits par le webhook | signature Stripe vérifiée ; aucun client ne peut s'auto-attribuer un palier |
| Clé secrète Stripe et `whsec_` | serveur Render | jamais dans le HTML ni sur GitHub |

## Modifier le contenu

Modifiez `content/courses.py` (titres, scènes, code, exercices, prix), puis lancez :
```bash
python content/courses.py && python scripts/seed.py
python scripts/build_demo.py     # optionnel : met à jour la démo
```
