# Mettre AutomaLab en ligne (Render) et activer le paiement

Guide pas à pas, pour une personne qui n'est pas développeuse. Comptez environ 30 à 45 minutes la première fois.
**Les clés secrètes se saisissent uniquement dans Render (jamais dans GitHub, jamais dans une conversation).**

> ⚠️ Avant de commencer : votre dépôt GitHub `academie` est **public**. Il contient les leçons et **les réponses aux exercices**.
> Passez-le en privé : GitHub → dépôt → *Settings* → *Danger Zone* → *Change repository visibility* → *Make private*.
> Render peut lire un dépôt privé une fois GitHub connecté. Vérifiez d'abord que ce dépôt ne contient pas d'autres projets que vous voulez garder publics.

## Partie 1 — Créer le compte et la base de données

1. Allez sur **render.com** → *Get Started* → créez un compte avec votre adresse e-mail (ou GitHub).
2. Connectez GitHub : *Account Settings* → *GitHub* → autorisez l'accès au dépôt `selwateaching/academie`.
3. **Base de données** : bouton **New +** → **PostgreSQL**.
   - Name : `automa-db` · Region : **Frankfurt** · Plan : *Free* pour tester (*Basic* pour la vraie vie, car l'offre gratuite est limitée dans le temps : vérifiez les conditions actuelles de Render).
   - Cliquez **Create Database**, attendez qu'elle soit « Available ».
   - Sur la page de la base, copiez **Internal Database URL** (vous en aurez besoin à l'étape suivante).

## Partie 2 — Créer le site

1. **New +** → **Web Service** → choisissez le dépôt `selwateaching/academie`.
2. Remplissez :
   | Champ | Valeur |
   |---|---|
   | Name | `automalab` |
   | Region | Frankfurt (la même que la base) |
   | Branch | `claude/dazzling-heisenberg-fm6qm4` (ou la branche principale une fois le travail fusionné) |
   | Root Directory | `automa` |
   | Runtime | Python 3 |
   | Build Command | `pip install -r requirements.txt` |
   | Start Command | `gunicorn server:app --workers 1 --threads 8 --timeout 120 --bind 0.0.0.0:$PORT` |
   | Health Check Path | `/healthz` |
   | Plan | *Free* pour tester (le site s'endort après un temps d'inactivité : le premier chargement est long). *Starter* pour la vraie vie. |
3. Descendez à **Environment Variables** et ajoutez :
   | Nom | Valeur |
   |---|---|
   | `PYTHON_VERSION` | `3.12.7` |
   | `SECRET_KEY` | une longue suite de caractères au hasard (au moins 40) |
   | `DATABASE_URL` | l'**Internal Database URL** copiée à la partie 1 |
   | `ADMIN_EMAILS` | votre adresse e-mail (le compte créé avec elle sera administrateur) |
   | `BRAND_NAME` | le nom affiché (par défaut `AutomaLab`) |
   | `PAID_ACCESS` | `1` (les offres sont payantes ; le 1er module de chaque parcours reste gratuit) |
   | `DEMO_PAYMENTS` | `0` |
4. Cliquez **Create Web Service**. Au bout de quelques minutes, Render affiche l'adresse du site, du type `https://automalab-xxxx.onrender.com`.
5. Retournez dans **Environment** et ajoutez **`BASE_URL`** = cette adresse exacte (sans `/` à la fin). Enregistrez : le site redémarre.
6. Ouvrez l'adresse, cliquez **Créer un compte** avec l'e-mail mis dans `ADMIN_EMAILS` : vous êtes administrateur (menu **Administration**).

## Partie 3 — Les prix

Dans **Environment**, ajoutez les prix en **nombres entiers** (sans symbole). Vous décidez des montants.

| Nom | Exemple de format | Sert à |
|---|---|---|
| `PRICE_MAKE_EUR`, `PRICE_N8N_EUR`, `PRICE_EXPERT_EUR` | `490` | paiement par carte (Stripe), en euros |
| `PRICE_MAKE_DZD`, `PRICE_N8N_DZD`, `PRICE_EXPERT_DZD` | `49000` | paiement Edahabia / CIB (Chargily), en dinars |

Une offre sans prix pour un moyen de paiement n'affiche pas ce bouton. Le paiement est **unique** et l'accès **sans limite de durée** (à modifier si vous voulez un abonnement : ce n'est pas prévu aujourd'hui).

## Partie 4 — Paiement par carte (Stripe)

1. Créez un compte sur **stripe.com**. Restez en **mode test** (interrupteur « Test mode » en haut du tableau de bord).
2. *Developers* → *API keys* → copiez la **Secret key** (elle commence par `sk_test_`).
3. Dans Render → Environment : `STRIPE_SECRET_KEY` = cette clé.
4. *(Recommandé)* *Developers* → *Webhooks* → *Add endpoint* :
   - URL : `https://VOTRE-SITE/api/webhook/stripe`
   - Événement : `checkout.session.completed`
   - Copiez le **Signing secret** (`whsec_…`) → Render : `STRIPE_WEBHOOK_SECRET`.
   - Sans webhook, le paiement fonctionne quand même : l'accès s'ouvre au retour du client sur le site.
5. **Tester** : sur la page *Offres*, cliquez « Payer par carte » → carte de test `4242 4242 4242 4242`, date future, code au choix → vous revenez sur le site : « Paiement confirmé » et l'offre est active. Le paiement apparaît dans *Administration → Paiements*.

## Partie 5 — Paiement en dinars (Chargily)

1. Créez un compte sur **Chargily Pay**, restez en **mode test**.
2. Dans son tableau de bord, récupérez la **clé secrète de test** (API keys).
3. Render → Environment : `CHARGILY_SECRET_KEY` = cette clé, `CHARGILY_MODE` = `test`.
4. Tester : boutons **Edahabia** / **CIB** sur la page *Offres*, avec les moyens de paiement de test de Chargily. L'adresse de notification est envoyée automatiquement à chaque paiement.

## Partie 6 — Passer en vrai paiement (plus tard, quand tout est validé)

1. Stripe : désactivez le mode test, copiez la clé `sk_live_…` et un nouveau secret de webhook en mode réel.
2. Chargily : clé réelle et `CHARGILY_MODE` = `live`.
3. Vérifiez **avant d'encaisser** : conditions générales de vente, mentions légales, TVA, délai de rétractation, politique de confidentialité (la page fournie est un **modèle à faire valider**). Je ne peux pas vous donner d'avis juridique : faites relire par un professionnel.
4. Choisissez un plan Render **payant** (site toujours allumé) et une base de données **payante** (données conservées).

## Dépannage

| Symptôme | Cause probable |
|---|---|
| Aucun bouton de paiement sur une offre | clé du prestataire ou prix de cette offre manquant dans Render |
| « Le service de paiement est momentanément indisponible » | clé invalide, ou prestataire injoignable : voir les *Logs* du site dans Render |
| Payé mais l'accès ne s'ouvre pas | le prestataire n'a pas encore confirmé : rechargez la page *Paiement* ; sinon *Administration → Paiements* montre le statut |
| Les comptes disparaissent au redémarrage | `DATABASE_URL` absente : le site utilise alors une base temporaire |
| Premier chargement très long | plan gratuit : le site s'endort |

## Ce que cette version ne fait pas encore
- Pas de remboursement ni d'avoir automatique (à faire depuis Stripe / Chargily, puis changer l'offre du compte dans *Administration → Apprenants*).
- Pas de factures PDF automatiques ni de TVA calculée (à gérer avec votre outil de facturation).
- Pas d'e-mails automatiques (confirmation de paiement, mot de passe oublié).
- Les appels à Stripe et Chargily ont été écrits d'après leurs documentations publiques et testés avec un faux prestataire : **faites un essai complet en mode test avant de vendre**.
