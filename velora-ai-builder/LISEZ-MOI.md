# VELORA AI BUILDER — guide pas à pas

*L'intelligence artificielle qui conçoit vos automatisations et vos agents IA — un produit VeloraIA.*

Ce guide est écrit pour une personne **non développeuse**. Suivez les étapes dans l'ordre.

---

## 1. Ce que fait déjà le logiciel (version 0.1)

| Fonction | État |
|---|---|
| Générateur de scénarios Make / n8n à partir d'une description en français | ✅ Prêt — **nécessite une clé d'IA** (étape 3) |
| Schéma visuel, étapes expliquées, configuration, connexions, documentation | ✅ |
| Fichier **n8n** importable (JSON) + **blueprint Make** (expérimental) | ✅ |
| Boutons Générer · Modifier · Corriger · Expliquer · Tester · Télécharger · Enregistrer | ✅ |
| Bibliothèque de **10 scénarios** (sans IA, sans crédit) | ✅ |
| Créateur d'agents IA (fiche complète + socle de sécurité imposé) | ✅ Nécessite une clé d'IA |
| Correcteur : analyse automatique gratuite + correction par IA + comparaison | ✅ |
| Formateur IA : exercices avec corrigé, publication, soumission, notation /20 | ✅ Nécessite une clé d'IA |
| 3 espaces (administrateur, apprenant, client) avec droits séparés | ✅ |
| Comptes, rôles, crédits IA, invitations, journal, sauvegardes quotidiennes | ✅ |
| Envoi d'un workflow dans **votre** n8n (toujours inactif, après confirmation) | ✅ |

### Ce qui n'est PAS (encore) fait — pour que vous ne soyez pas surprise
- **Firebase (Authentification + Firestore)** : non branché dans cette version. Les comptes et les données sont gérés par le serveur lui‑même (mots de passe chiffrés, fichier de données avec sauvegardes). Le stockage est isolé dans un seul fichier (`src/store.js`) pour pouvoir passer à Firestore ensuite sans tout réécrire.
- **Make — import automatique par API** : non fait. Make propose seulement le téléchargement du blueprint (à importer à la main).
- **Test d'un agent en conversation** (« bac à sable ») : non fait. Les agents sont des fiches de conception à tester ailleurs.
- **Mot de passe oublié par e-mail** : non fait. L'administrateur peut réinitialiser un mot de passe depuis « Utilisateurs & crédits ».
- **Paiement / abonnement en ligne** : non fait. Vous attribuez les crédits à la main (ou par code d'invitation).

### Ce qui a été testé, et ce qui ne l'a pas été
- ✅ **Testé automatiquement** (19 tests) : génération des fichiers, contrôles de structure, droits et isolation des données, crédits (y compris 20 demandes simultanées), invitations, exercices, corrigés masqués, correcteur, import n8n simulé, protections de sécurité.
- ✅ **Testé dans un vrai navigateur** : parcours complet des trois espaces, sur ordinateur et mobile.
- ✅ **Testé avec une vraie IA (OpenAI, `gpt-4o`)** : une génération réelle a produit un scénario valide du premier coup. Un défaut a été trouvé et corrigé (l'IA avait inventé un opérateur de recherche Gmail `keyword:` ; le logiciel le nettoie désormais). **Conclusion : l'IA peut inventer des détails plausibles mais faux. Relisez toujours.** Seul OpenAI a été essayé ; Claude (Anthropic) est prévu mais non essayé.
- ✅ **Import n8n vérifié dans un vrai n8n (n8n Cloud)** : le fichier généré pour un scénario (Gmail → Slack → Google Sheets) s'importe sans erreur ; les 3 nœuds, leurs liens, la note et leurs réglages sont reconnus. Les identifiants restent à connecter, c'est normal.
- ✅ **Déclencheur Gmail exécuté dans un vrai n8n** : le workflow généré a lu un vrai e-mail (filtre `urgent`) et l'a transmis à l'étape suivante. Les champs de l'e-mail (`Subject`, `From`, `To`, `snippet`, `internalDate`) ont été relevés sur la sortie réelle ; un défaut a été trouvé et corrigé grâce à ce test (la date est dans `internalDate`, et non `date`).
- ✅ **Automatisation exécutée de bout en bout dans un vrai n8n** : scénario Gmail → Gmail (lire un e-mail « urgent », envoyer un rappel) généré par VELORA, importé, connecté, exécuté ; le rappel est bien arrivé dans la boîte mail. Un défaut trouvé : l'IA avait proposé une adresse d'exemple (`vous@example.com`) ; VELORA l'affiche désormais comme « à renseigner ». **Vérifiez toujours le champ « To » avant d'exécuter.**
- ⚠️ **Pas encore prouvé** : les étapes **Slack** et **Google Sheets** n'ont jamais tourné (comptes non connectés) ; les 9 autres scénarios de la bibliothèque n'ont pas été importés ; le **blueprint Make** (expérimental, format non documenté par Make) et **les noms de champs Make** (e-mail Gmail, IA…) n'ont pas été vérifiés dans un vrai Make. C'est pour cela que le logiciel affiche « non testé » et ne passe à « testé » que **sur votre confirmation** après un vrai test.

---

## 2. Lancer le logiciel sur votre ordinateur (pour l'essayer)

1. Installez **Node.js** (version « LTS ») : https://nodejs.org
2. Ouvrez un terminal dans le dossier `velora-ai-builder` et tapez :
   ```bash
   npm install
   ```
3. Copiez le modèle de configuration :
   ```bash
   cp .env.example .env
   ```
4. Ouvrez `.env` avec un éditeur de texte et remplissez au minimum `ADMIN_EMAIL` et `ADMIN_PASSWORD`.
5. Démarrez (Node 20.6 ou plus récent) :
   ```bash
   node --env-file=.env server.js
   ```
6. Ouvrez http://localhost:3000 et connectez‑vous avec l'e‑mail et le mot de passe administrateur.

Sans clé d'IA, tout fonctionne **sauf** les boutons qui appellent l'IA (génération, modification, agents, exercices, correction IA). La bibliothèque, les vérifications, l'analyse automatique et les téléchargements restent disponibles.

---

## 3. Connecter l'intelligence artificielle (ce que *vous* devez faire)

Choisissez **un** fournisseur (ou les deux) :

**Option A — Claude (Anthropic)**
1. Créez un compte sur https://console.anthropic.com et ajoutez un moyen de paiement.
2. *API Keys* → *Create Key* → copiez la clé (elle commence par `sk-ant-`).
3. Placez‑la dans la variable `ANTHROPIC_API_KEY`.

**Option B — OpenAI**
1. Créez un compte sur https://platform.openai.com et ajoutez un crédit.
2. *API keys* → *Create new secret key* → copiez la clé (elle commence par `sk-`).
3. Placez‑la dans la variable `OPENAI_API_KEY`.

> 🔒 La clé reste **uniquement sur le serveur**. Elle n'est jamais envoyée au navigateur. Ne l'écrivez jamais dans un e‑mail, un message ou le code.

Redémarrez le logiciel : le tableau de bord n'affiche plus l'avertissement « IA non connectée » et *Paramètres → Connexion à l'IA* indique le modèle utilisé.

**Coût** : chaque action IA coûte 1 *crédit* côté VELORA (vous décidez combien en donner) et quelques centimes côté fournisseur.

---

## 4. Mettre en ligne sur Render

> ⚠️ **Important — vos données.** L'offre *gratuite* de Render **efface les fichiers à chaque redémarrage** : comptes, projets et crédits disparaîtraient. Pour un usage réel, prenez une offre payante **avec un « Disk »** (disque persistant), comme ci‑dessous.

1. Le code est dans le dépôt GitHub, dossier `velora-ai-builder`.
2. Sur https://render.com : **New → Web Service** → choisissez le dépôt.
3. Réglages :
   - **Root Directory** : `velora-ai-builder`
   - **Runtime** : Node
   - **Build Command** : `npm install --omit=dev`
   - **Start Command** : `node server.js`
   - **Health Check Path** : `/healthz`
   - **Instance type** : une offre payante (*Starter*)
4. **Advanced → Add Disk** : *Mount Path* `/var/data`, taille 1 Go.
5. **Environment → Add Environment Variable** :

   | Nom | Valeur |
   |---|---|
   | `NODE_ENV` | `production` |
   | `DATA_DIR` | `/var/data` |
   | `SECRET_KEY` | une longue suite de caractères au hasard |
   | `ADMIN_EMAIL` | votre e‑mail |
   | `ADMIN_PASSWORD` | un mot de passe long et secret |
   | `ANTHROPIC_API_KEY` *ou* `OPENAI_API_KEY` | votre clé d'IA |
   | `REGISTRATION_OPEN` | `false` si vous voulez des inscriptions **uniquement sur invitation** (recommandé) |

6. **Create Web Service**. Au bout de quelques minutes, Render donne l'adresse du site (vous pourrez ensuite y rattacher un nom de domaine, par ex. `builder.veloraia.fr`).
7. Connectez‑vous avec `ADMIN_EMAIL` / `ADMIN_PASSWORD`, puis **changez le mot de passe** dans *Paramètres*.

Un fichier modèle `render.yaml` est fourni dans le dossier, à titre d'exemple (le fichier `render.yaml` à la racine du dépôt gère d'autres services : je ne l'ai pas modifié).

---

## 5. Utiliser les trois espaces

**Administrateur (vous / VeloraIA)** — *Utilisateurs & crédits* : ajustez les crédits, changez les rôles, désactivez un compte, réinitialisez un mot de passe, créez des **codes d'invitation**. *Formation* : créez des exercices avec l'IA, publiez‑les, corrigez les projets rendus. *Journal & sauvegardes* : traçabilité et copies de sécurité.

**Apprenant** — s'inscrit avec un **code d'invitation** `APP-XXXXXXXX` que vous créez. Il a l'assistant IA, la bibliothèque, les exercices (corrigé débloqué après le rendu), ses projets et leur soumission au formateur.

**Client** — s'inscrit seul (ou avec un code `CLI-…`). Il reçoit quelques crédits d'essai, puis vous lui en attribuez davantage.

---

## 6. Règles de sécurité intégrées

- Rien n'est **jamais activé, envoyé ou exécuté** automatiquement. L'envoi vers n8n crée un workflow **inactif**, après une confirmation explicite.
- Les statuts sont honnêtes : *Brouillon – non testé* → *Structure vérifiée* → *Testé* **seulement si vous le confirmez**.
- Les clés d'API ne vont jamais au navigateur ; la clé n8n d'un utilisateur est chiffrée sur le serveur et jamais réaffichée.
- Toute réponse de l'IA est **contrôlée** (types d'étapes autorisés, liens, références, clés en dur…) avant d'être acceptée ; un crédit est **remboursé** si le résultat est invalide ou si l'IA échoue.
- Chaque utilisateur ne voit que ses propres données ; les accès administrateur sont vérifiés côté serveur.
- Les agents IA reçoivent automatiquement un socle de règles de sécurité et une validation humaine.

---

## 6 bis. Livrer un scénario à un client : méthode recommandée

1. Décrivez le besoin dans le **Générateur** (outils, déclencheur, règles, exceptions), puis relisez le schéma et les étapes. Corrigez avec **Modifier**.
2. Vérifiez à l'œil les valeurs que l'IA peut inventer (filtres, noms de champs, URL d'API).
3. **Importez le fichier dans un n8n de test**, puis lancez le déclencheur : double-clic sur la première carte → connexion Google → **Fetch Test Event**. Contrôlez que les champs reçus (`Subject`, `From`, `snippet`…) sont bien ceux utilisés par les étapes suivantes. Pour l'import : onglet **Fichiers** → **Copier**, puis dans n8n, workflow vide → clic sur le canevas → `Ctrl + V`. (Si le téléchargement est bloqué par le navigateur, le copier-coller évite le problème.) Contrôlez que les nœuds, les liens et les réglages s'affichent.
4. Chez le client : connectez **ses** comptes (invitation ou connexion OAuth, jamais son mot de passe), testez avec des données fictives et vos propres adresses.
5. N'activez qu'après un test réussi. Remettez au client la documentation générée (onglet **Documentation**).

> Sur Render en offre gratuite, les données (comptes, scénarios) sont effacées à chaque redémarrage : copiez ou téléchargez vos fichiers dès qu'ils sont prêts, ou passez à l'offre payante avec disque.

---

## 7. Et maintenant ?

Ordre conseillé pour la suite : (1) ~~offre Render payante avec disque~~ *(fait : données conservées)*, (2) un test d'exécution complet (Slack, Google Sheets connectés) puis un essai dans Make pour vérifier ses champs, (3) un premier groupe d'apprenants avec un code d'invitation, (4) passage à Firebase si vous voulez des comptes gérés par Google, (5) bac à sable d'agents, import Make par API.

Pour toute question : www.veloraia.fr
