# AutomaLab — dossier de conception de l'école

Programme, découpage, parcours, durées, offres et architecture technique, **générés à partir du contenu réel de la plateforme** (rien n'est annoncé qui n'existe pas).

## 1. Ce qui est livré et ce qui ne l'est pas (état des lieux honnête)

| | Cahier des charges | Livré |
|---|---|---|
| Parcours | 6 | **7** (Fondamentaux, Make, Airtable, n8n, IA, Projets professionnels + Professionnalisation) |
| Projets pratiques | ≥ 15 | **21** (chacun à construire sur Make **et** n8n = 42 exercices de construction) |
| Leçons | — | **70** |
| Exercices auto-corrigés | — | **250** |
| Durée | ≈ 70 h | **≈ 12 h de lecture + ≈ 25 h de pratique estimée** (soit ≈ 37 h) |

**Ce que la plateforme fait déjà :** tableau de bord, catalogue, parcours par niveau, leçons avec objectifs et prérequis, quiz et exercices interactifs, simulateur de scénarios (Make et n8n), corrigés détaillés, suivi de progression, espace projets avec correction par un responsable, grille de compétences (16 compétences), portfolio, examens chronométrés, attestations vérifiables, back-office (organisations, responsables d'équipe, export CSV), marque blanche, trois offres.

**Ce qui reste à produire (non fait, à ne pas promettre tel quel) :**

- **Vidéos explicatives et démonstrations écran par écran** : la plateforme sait afficher un lien vidéo par leçon (champ `video`), mais aucune vidéo n'existe. À tourner par vous ou un formateur sur les versions actuelles de Make, n8n et Airtable.
- **Captures d'écran des interfaces actuelles** : non incluses (les interfaces changent ; les leçons décrivent les concepts et les gestes sans inventer de menus). À ajouter après vérification sur les logiciels.
- **Supports PDF dédiés** : chaque leçon propose une « fiche à imprimer » (impression/PDF du navigateur) ; des PDF mis en page sur mesure restent à créer.
- **Volume** : l'objectif de 70 h demande environ 33 h supplémentaires de contenu (vidéos, ateliers guidés, défis, études de cas).
- **Contenu à faire relire** par un praticien avant la vente : les noms de menus, quotas et limites des outils évoluent.
- **Paiement en ligne** : non branché (mode démonstration).

## 2. Programme pédagogique

### 🧱 Fondamentaux de l'automatisation

Le socle commun : déclencheurs, API, JSON, authentification, choix des process et calcul du ROI.  
*Public : Tout le monde — à faire en premier.* — 2 modules · 6 leçons · 26 exercices · ≈ 50 min de lecture · ≈ 0.9 h de pratique estimée · examen de 13 questions

**🧱 Les briques de l'automatisation** (Débutant) — Déclencheur, action, données, API, webhook, JSON, authentification : le vocabulaire commun à n8n et à Make.

- *Déclencheur, actions et données* — 8 min, 5 exercices
  - objectif : Distinguer déclencheur, action et données
  - objectif : Reconnaître les trois familles de déclencheurs
- *API, webhook et JSON en 10 minutes* — 10 min, 6 exercices
  - objectif : Choisir le bon verbe HTTP et lire un code de réponse
  - objectif : Lire un champ dans un JSON
- *Authentification : clés API, OAuth, credentials* — 8 min, 4 exercices
  - objectif : Choisir une méthode d'authentification adaptée
  - objectif : Appliquer le moindre privilège

**🧭 Repérer et chiffrer les bonnes automatisations** (Débutant) — Quelles tâches automatiser en premier, comment cartographier un process et calculer le retour sur investissement.

- *Quelles tâches automatiser en premier ?* — 7 min, 4 exercices
  - objectif : Repérer les tâches qui méritent d'être automatisées
  - objectif : Éviter les mauvais premiers projets
- *Cartographier un process avant d'ouvrir l'outil* — 8 min, 3 exercices
  - objectif : Cartographier un process avant de construire
  - objectif : Prévoir exceptions et validations humaines
- *Calculer le ROI et choisir n8n ou Make* — 9 min, 4 exercices
  - objectif : Calculer le gain mensuel et le retour sur investissement
  - objectif : Choisir entre n8n et Make selon le contexte

### 🟣 Maîtriser Make

Scénarios, bundles, formules, routeurs, itérateurs, agrégateurs, data stores et gestion des erreurs.  
*Public : Équipes qui veulent démarrer vite avec une interface très visuelle.* — 4 modules · 10 leçons · 40 exercices · ≈ 95 min de lecture · ≈ 1.6 h de pratique estimée · examen de 20 questions

**🟣 Make : prise en main** (Débutant) — Scénarios, modules, bundles, connexions, planification et opérations : créer et lancer un premier scénario.

- *L'éditeur Make : scénarios, modules, bundles* — 8 min, 4 exercices
  - objectif : Nommer les éléments de l'éditeur Make
  - objectif : Comprendre bundles et opérations
- *Premier scénario : formulaire → Google Sheets → e-mail* — 10 min, 3 exercices
  - objectif : Construire un premier scénario de bout en bout
  - objectif : Mapper un champ avec {{n.champ}}
- *Planification, opérations et crédits* — 8 min, 3 exercices
  - objectif : Régler la planification
  - objectif : Estimer et réduire la consommation d'opérations

**🧮 Make : bundles, mapping et fonctions** (Intermédiaire) — Cartographier les données avec {{ }}, les fonctions de texte/date/condition, les tableaux et les variables.

- *Le mapping et les fonctions Make* — 11 min, 7 exercices
  - objectif : Utiliser les fonctions de texte, de date et de condition
  - objectif : Mapper des données entre modules
- *Tableaux, itérateurs et agrégateurs* — 11 min, 4 exercices
  - objectif : Utiliser Iterator et aggregators
  - objectif : Produire un récapitulatif unique
- *Variables, Set Multiple Variables et Data stores* — 8 min, 3 exercices
  - objectif : Utiliser variables et data stores
  - objectif : Mettre en place un anti-doublon

**🔱 Make : routeurs, filtres et logique** (Intermédiaire) — Router, filtres, route de secours, scénarios multi-branches et réutilisation.

- *Filtres et routeurs* — 10 min, 4 exercices
  - objectif : Placer filtres et routeurs
  - objectif : Toujours prévoir une route de secours
- *Chaînage, webhooks et scénarios enfants* — 9 min, 3 exercices
  - objectif : Créer et sécuriser un webhook Make
  - objectif : Renvoyer une réponse à l'appelant

**🛡️ Make : erreurs, webhooks et exécutions** (Avancé) — Gestionnaires d'erreur (Ignore, Resume, Rollback, Break), exécutions incomplètes, quotas et bonnes pratiques de production.

- *Gérer les erreurs : Ignore, Resume, Commit, Rollback, Break* — 12 min, 6 exercices
  - objectif : Choisir le gestionnaire d'erreur adapté
  - objectif : Conserver et relancer les exécutions incomplètes
- *Bonnes pratiques de production et gouvernance* — 8 min, 3 exercices
  - objectif : Mettre un scénario en production proprement
  - objectif : Organiser, sauvegarder et gouverner

### 🗃️ Maîtriser Airtable

Bases, tables, champs, relations, formules, vues, formulaires, interfaces, API et connexion à Make et n8n.  
*Public : Pour donner une mémoire fiable à vos automatisations.* — 3 modules · 9 leçons · 40 exercices · ≈ 87 min de lecture · ≈ 1.7 h de pratique estimée · examen de 20 questions

**🗃️ Airtable : concevoir sa base de données** (Débutant) — Bases, tables, enregistrements, types de champs et relations : la mémoire de toutes vos automatisations.

- *Pourquoi Airtable : un tableur qui se comporte comme une base de données* — 9 min, 4 exercices
  - objectif : Nommer base, table, enregistrement, champ et vue
  - objectif : Expliquer pourquoi une base vaut mieux qu'un tableur
- *Choisir le bon type de champ* — 9 min, 4 exercices
  - objectif : Choisir le bon type de champ
  - objectif : Préparer des données exploitables par une automatisation
- *Relations entre tables : lier, rechercher, cumuler* — 11 min, 5 exercices
  - objectif : Relier des tables
  - objectif : Utiliser lookup et rollup

**🧮 Airtable : formules, vues, formulaires et interfaces** (Intermédiaire) — Calculer, filtrer, collecter et présenter : rendre sa base utilisable par toute l'équipe.

- *Les formules Airtable* — 11 min, 8 exercices
  - objectif : Écrire des formules Airtable courantes
  - objectif : Créer un champ-drapeau lisible par Make/n8n
- *Vues, filtres, tri et regroupements* — 8 min, 3 exercices
  - objectif : Choisir la bonne vue
  - objectif : Créer une vue filtrée comme source d'automatisation
- *Formulaires et interfaces* — 9 min, 3 exercices
  - objectif : Créer un formulaire contrôlé
  - objectif : Découvrir Interface Designer

**🔗 Airtable : automatisations, API et connexion à Make / n8n** (Avancé) — Automatisations natives, jeton d'accès, requêtes API, et branchement fiable sur Make et n8n.

- *Les automatisations natives d'Airtable* — 9 min, 3 exercices
  - objectif : Configurer une automatisation native
  - objectif : Choisir entre natif et Make/n8n
- *L'API d'Airtable : jeton, identifiants, requêtes* — 10 min, 5 exercices
  - objectif : Préparer un appel à l'API Airtable (jeton, identifiants)
  - objectif : Respecter les limites et la pagination
- *Brancher Airtable sur Make et n8n sans doublons* — 11 min, 5 exercices
  - objectif : Brancher Airtable sur Make et n8n
  - objectif : Éviter les doublons avec une recherche préalable

### 🟠 Maîtriser n8n

Workflows, items, expressions, connecteurs administratifs, erreurs, sécurité et auto-hébergement.  
*Public : Équipes qui veulent de la puissance et la maîtrise des données.* — 4 modules · 13 leçons · 54 exercices · ≈ 121 min de lecture · ≈ 2.0 h de pratique estimée · examen de 20 questions

**🟠 n8n : prise en main** (Débutant) — L'interface, les workflows, les nœuds, les exécutions : construire, tester et activer un premier workflow.

- *L'interface : workflows, nœuds, exécutions* — 8 min, 4 exercices
  - objectif : Nommer les éléments de l'interface n8n
  - objectif : Distinguer éditeur et production
- *Premier workflow : formulaire → Google Sheets → e-mail* — 10 min, 3 exercices
  - objectif : Construire un premier workflow de bout en bout
  - objectif : Lire un champ avec une expression
- *Tester, épingler des données, activer* — 7 min, 3 exercices
  - objectif : Tester sans déranger la production
  - objectif : Activer un workflow correctement

**🧮 n8n : données et expressions** (Intermédiaire) — Items, JSON, expressions {{ }}, IF, Switch, Merge, Edit Fields, dates : maîtriser le cœur d'n8n.

- *Items et JSON : comment n8n fait circuler les données* — 9 min, 5 exercices
  - objectif : Comprendre comment n8n traite une liste d'items
  - objectif : Choisir Split Out, Aggregate ou Loop
- *Expressions {{ }} : lire et transformer les données* — 11 min, 7 exercices
  - objectif : Écrire des expressions {{ }} courantes
  - objectif : Transformer texte, nombres et dates
- *IF, Switch, Merge, Edit Fields* — 9 min, 4 exercices
  - objectif : Orienter les données avec IF, Switch et Merge
  - objectif : Standardiser avec Edit Fields
- *Code node, dates et pièces jointes* — 9 min, 4 exercices
  - objectif : Savoir quand utiliser le nœud Code
  - objectif : Manipuler dates et pièces jointes

**🔌 n8n : connecteurs administratifs** (Intermédiaire) — Gmail, Google Sheets, Drive, Webhook, HTTP Request, Schedule, Wait et approbations.

- *Gmail, Google Sheets et Drive : le trio administratif* — 10 min, 4 exercices
  - objectif : Automatiser Gmail, Sheets et Drive
  - objectif : Éviter les doublons avec une colonne clé
- *Webhook et HTTP Request* — 10 min, 4 exercices
  - objectif : Recevoir un webhook en sécurité
  - objectif : Appeler une API avec HTTP Request
- *Schedule, Wait et approbations humaines* — 9 min, 4 exercices
  - objectif : Planifier un workflow et le mettre en pause
  - objectif : Intégrer une approbation humaine

**🛡️ n8n : fiabilité et production** (Avancé) — Gestion des erreurs, retry, workflows d'erreur, sous-workflows, sécurité, sauvegardes et auto-hébergement.

- *Gérer les erreurs : retry, Continue, workflow d'erreur* — 11 min, 5 exercices
  - objectif : Configurer retry, sortie d'erreur et workflow d'erreur
  - objectif : Rendre les échecs visibles
- *Sous-workflows et organisation* — 8 min, 3 exercices
  - objectif : Découper en sous-workflows
  - objectif : Organiser et nommer ses workflows
- *Sécurité, auto-hébergement et sauvegardes* — 10 min, 4 exercices
  - objectif : Sécuriser une instance auto-hébergée
  - objectif : Prévoir sauvegardes et conformité RGPD

### 🤖 IA et agents

Extraire, classer, résumer ; appeler ChatGPT et Claude par API ; prompts structurés ; agents, garde-fous, RGPD et coûts.  
*Public : Une fois Make ou n8n en main.* — 2 modules · 6 leçons · 27 exercices · ≈ 60 min de lecture · ≈ 1.0 h de pratique estimée · examen de 13 questions

**🤖 IA et automatisation administrative** (Avancé) — Extraire, classer, résumer avec un modèle de langage ; agents, garde-fous, confidentialité et coûts.

- *Extraire, classer, résumer : l'IA comme brique de scénario* — 10 min, 4 exercices
  - objectif : Utiliser l'IA pour extraire, classer et résumer
  - objectif : Imposer un format de sortie exploitable
- *Agents IA et garde-fous* — 9 min, 4 exercices
  - objectif : Distinguer workflow et agent
  - objectif : Appliquer les garde-fous d'un agent
- *RGPD, confidentialité et coûts de l'IA* — 8 min, 3 exercices
  - objectif : Appliquer les bases du RGPD à l'IA
  - objectif : Estimer et maîtriser les coûts

**🧠 ChatGPT, Claude et agents dans vos scénarios** (Avancé) — Appeler un modèle par API, écrire des prompts structurés, obtenir du JSON fiable, construire des agents avec outils, mémoire et validation humaine.

- *Appeler un modèle d'IA par API depuis Make ou n8n* — 11 min, 5 exercices
  - objectif : Appeler un modèle d'IA par API ou connecteur
  - objectif : Sécuriser la clé et maîtriser le coût
- *Prompts structurés et sorties JSON fiables* — 11 min, 6 exercices
  - objectif : Écrire un prompt structuré
  - objectif : Obtenir et valider une sortie JSON
- *Agents IA : outils, mémoire et validation humaine* — 11 min, 5 exercices
  - objectif : Concevoir un agent avec outils et mémoire
  - objectif : Imposer garde-fous et validation humaine

### 🎯 Projets professionnels

21 projets réels (facturation, CRM, rendez-vous, assistant IA, stock, agence, garage, formation, système complet…) à construire sur n8n ET Make.  
*Public : Après les modules d'outils : on passe à la pratique.* — 6 modules · 21 leçons · 42 exercices · ≈ 252 min de lecture · ≈ 17.5 h de pratique estimée · attestation à 16 projets sur 21

**💶 Finance et facturation** (Pratique) — Factures, facturation, notes de frais et relances : les process les plus rentables à automatiser.

- *🧾 Facturation : de la commande à la facture envoyée* — 12 min, 2 exercices
  - objectif : Construire « Facturation : de la commande à la facture envoyée » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 560 € par mois
- *🧾 Factures fournisseurs : de l'e-mail au tableau* — 12 min, 2 exercices
  - objectif : Construire « Factures fournisseurs : de l'e-mail au tableau » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 700 € par mois
- *🧳 Notes de frais avec seuil de validation* — 12 min, 2 exercices
  - objectif : Construire « Notes de frais avec seuil de validation » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 560 € par mois
- *💶 Relances de factures clients impayées* — 12 min, 2 exercices
  - objectif : Construire « Relances de factures clients impayées » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 233 € par mois

**🧑‍🤝‍🧑 Ressources humaines** (Pratique) — Onboarding, congés et candidatures — avec validations humaines et RGPD.

- *👋 Onboarding d'un nouvel employé* — 12 min, 2 exercices
  - objectif : Construire « Onboarding d'un nouvel employé » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 240 € par mois
- *🌴 Demandes de congés avec validation* — 12 min, 2 exercices
  - objectif : Construire « Demandes de congés avec validation » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 456 € par mois
- *🧑‍💼 Tri des candidatures reçues par e-mail* — 12 min, 2 exercices
  - objectif : Construire « Tri des candidatures reçues par e-mail » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 800 € par mois

**🏢 Administration, support et direction** (Pratique) — Tri d'e-mails, archivage, comptes-rendus, rapports, contrats et portail interne.

- *📥 Tri automatique des e-mails entrants* — 12 min, 2 exercices
  - objectif : Construire « Tri automatique des e-mails entrants » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 600 € par mois
- *🗂️ Archivage automatique des documents* — 12 min, 2 exercices
  - objectif : Construire « Archivage automatique des documents » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 300 € par mois
- *📝 Compte-rendu de réunion et actions* — 12 min, 2 exercices
  - objectif : Construire « Compte-rendu de réunion et actions » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 562 € par mois
- *📈 Rapport hebdomadaire automatique* — 12 min, 2 exercices
  - objectif : Construire « Rapport hebdomadaire automatique » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 270 € par mois
- *📜 Alertes d'échéance de contrats* — 12 min, 2 exercices
  - objectif : Construire « Alertes d'échéance de contrats » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 1250 € par mois
- *🪝 Portail interne : demande reçue par webhook* — 12 min, 2 exercices
  - objectif : Construire « Portail interne : demande reçue par webhook » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 500 € par mois

**📇 Commercial et relation client** (Pratique) — CRM intelligent, rendez-vous, assistant IA pour les e-mails et gestion des commandes et du stock.

- *📇 CRM intelligent : prospects, qualification et relances* — 12 min, 2 exercices
  - objectif : Construire « CRM intelligent : prospects, qualification et relances » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 800 € par mois
- *📅 Prise de rendez-vous : formulaire, agenda, confirmation et rappel* — 12 min, 2 exercices
  - objectif : Construire « Prise de rendez-vous : formulaire, agenda, confirmation et rappel » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 467 € par mois
- *🤖 Assistant IA : lire les e-mails, classer et préparer les réponses* — 12 min, 2 exercices
  - objectif : Construire « Assistant IA : lire les e-mails, classer et préparer les réponses » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 1600 € par mois
- *📦 Commandes et stock : vérification, mise à jour et alerte de réapprovisionnement* — 12 min, 2 exercices
  - objectif : Construire « Commandes et stock : vérification, mise à jour et alerte de réapprovisionnement » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 640 € par mois

**🏠 Projets par métier** (Pratique) — Agence immobilière, garage, organisme de formation : adapter un système à un secteur.

- *🏠 Agence immobilière : demandes de visite* — 12 min, 2 exercices
  - objectif : Construire « Agence immobilière : demandes de visite » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 900 € par mois
- *🔧 Garage : devis et rappels d'entretien* — 12 min, 2 exercices
  - objectif : Construire « Garage : devis et rappels d'entretien » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 1050 € par mois
- *🎓 Organisme de formation : inscription, convention et attestation* — 12 min, 2 exercices
  - objectif : Construire « Organisme de formation : inscription, convention et attestation » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 1200 € par mois

**🏢 Projet de synthèse** (Pratique) — Assembler webhook, base, IA, documents, validation humaine, alertes et gestion d'erreurs dans un système complet.

- *🏢 Système complet de gestion d'entreprise* — 12 min, 2 exercices
  - objectif : Construire « Système complet de gestion d'entreprise » sur n8n puis sur Make
  - objectif : Anticiper les exceptions et les pièges de ce cas réel
  - objectif : Chiffrer le gain : ≈ 3000 € par mois

### 🤝 Professionnaliser son activité

Rendez-vous de découverte, cahier des charges, chiffrage, tests et recette, documentation, maintenance, contrat et RGPD.  
*Public : Pour proposer ses automatisations à des clients.* — 2 modules · 5 leçons · 21 exercices · ≈ 49 min de lecture · ≈ 0.7 h de pratique estimée · examen de 10 questions

**🤝 Concevoir pour un client** (Avancé) — Rendez-vous de découverte, cahier des charges, périmètre et chiffrage : transformer un besoin flou en projet clair.

- *Le rendez-vous de découverte et le cahier des charges* — 10 min, 4 exercices
  - objectif : Conduire un rendez-vous de découverte
  - objectif : Rédiger un cahier des charges avec périmètre et exclusions
- *Chiffrer et proposer : forfait, maintenance, valeur* — 10 min, 4 exercices
  - objectif : Choisir un modèle de facturation
  - objectif : Estimer, chiffrer et argumenter une proposition

**🛠️ Livrer, documenter, maintenir et sécuriser** (Avancé) — Tests de recette, documentation, déploiement, maintenance, contrat, RGPD et responsabilités.

- *Tester, recetter et documenter* — 10 min, 4 exercices
  - objectif : Tester cas nominaux, limites et erreurs
  - objectif : Faire valider une recette et documenter
- *Déployer, surveiller et maintenir* — 9 min, 4 exercices
  - objectif : Déployer, surveiller et maintenir
  - objectif : Prévoir sauvegardes et propriété des comptes
- *Contrat, RGPD et responsabilités* — 10 min, 5 exercices
  - objectif : Situer son rôle de sous-traitant
  - objectif : Rédiger les clauses essentielles et ne pas confondre attestation et certification

## 3. Structure d'une leçon

| Élément demandé | Dans la plateforme |
|---|---|
| Titre, durée | ✔ |
| Objectifs pédagogiques | ✔ (encadré en tête de leçon) |
| Prérequis | ✔ |
| Cours détaillé, explication accessible | ✔ (sans supposer de programmation) |
| Schémas de workflow | ✔ dans le simulateur et les modèles ; schémas dessinés : à enrichir |
| Démonstration pas à pas | ✔ textuelle (pas à pas) ; vidéo : à produire |
| Exercice guidé / autonome | ✔ exercices dans la leçon ; projets autonomes dans « Projets professionnels » |
| Quiz avec réponses expliquées | ✔ explication après réussite ou 2 échecs |
| Défi professionnel | ✔ projets à construire + remise à un correcteur |
| Corrigé détaillé | ✔ (scénarios : après réussite, étape par étape) |

## 4. Parcours de progression recommandé

1. **Niveau 1 — Initiation** : Fondamentaux → Make (modules 1-2) *ou* n8n (modules 1-2) → Airtable (module 1) → 3 premiers projets (archivage, relances, rendez-vous).
2. **Niveau 2 — Professionnel** : Make 3-4 / n8n 3-4 → Airtable 2-3 → projets de finance, RH et commercial → attestations d'outil.
3. **Niveau 3 — Expert** : IA et agents → projets par métier → **projet de synthèse** → Professionnalisation → projet final noté → attestation « Expert·e en automatisation et IA ».

## 5. Évaluation

- Tests : exercices dans chaque leçon + **examen chronométré** par parcours (réussite à 70 %, 30 min).
- **Exercices pratiques** : 42 scénarios à construire, corrigés par le simulateur (briques **et** réglages).
- **Projets à remettre** : correction par un responsable (validé / à reprendre, note sur 100, retour écrit) ; projets validés → portfolio.
- **Grille de compétences** (calculée automatiquement) :
  - Comprendre la logique d'automatisation — Déclencheurs, actions, données, API, JSON, authentification.
  - Identifier et chiffrer une automatisation — Choisir les bons process, cartographier, calculer le ROI.
  - Construire des scénarios Make — Modules, bundles, mapping, fonctions, planification.
  - Orienter et répéter avec Make — Filtres, routeurs, itérateurs, agrégateurs, webhooks.
  - Fiabiliser un scénario Make — Gestionnaires d'erreur, exécutions incomplètes, production.
  - Construire des workflows n8n — Interface, nœuds, tests, activation.
  - Maîtriser données et expressions n8n — Items, JSON, expressions, IF/Switch/Merge, Code.
  - Connecter des outils et des API avec n8n — Gmail, Sheets, Drive, webhooks, HTTP, approbations.
  - Fiabiliser et sécuriser n8n — Erreurs, sous-workflows, auto-hébergement, sauvegardes.
  - Modéliser une base Airtable — Tables, champs, relations, lookup et rollup.
  - Calculer et présenter avec Airtable — Formules, vues, formulaires, interfaces.
  - Automatiser et connecter Airtable — Automatisations natives, API, Make/n8n sans doublons.
  - Intégrer l'IA dans un scénario — Extraction, classification, API de modèles, prompts, JSON.
  - Réaliser des projets professionnels — Facturation, CRM, rendez-vous, stock, secteurs, système complet.
  - Concevoir et chiffrer pour un client — Découverte, cahier des charges, proposition.
  - Livrer, documenter et maintenir — Tests, recette, documentation, maintenance, contrat, RGPD.
- **Projet final** noté sur la grille :
  - Cahier des charges clair (objectif, périmètre, exclusions)
  - Scénario fonctionnel de bout en bout
  - Gestion des erreurs et des exceptions
  - Sécurité et RGPD (accès, données, durée de conservation)
  - Documentation et plan de tests
  - Valeur métier chiffrée (ROI)

> **Important :** les attestations délivrées sont des **attestations internes de réussite**. Elles ne sont **pas** des certifications professionnelles reconnues par l'État (RNCP, etc.). La plateforme le rappelle sur chaque attestation et dans le pied de page.

## 6. Durée et offres (proposition à valider)

Les durées ci-dessous sont calculées sur le contenu actuel (lecture + pratique estimée).

| Offre | Parcours inclus | Contenu actuel |
|---|---|---|
| Offre 1 — Automatisation avec Make | Fondamentaux de l'automatisation, Maîtriser Make, Maîtriser Airtable, Projets professionnels | ≈ 8 h lecture + ≈ 22 h pratique |
| Offre 2 — Automatisation avancée avec n8n | Fondamentaux de l'automatisation, Maîtriser n8n, Maîtriser Airtable, IA et agents, Projets professionnels | ≈ 10 h lecture + ≈ 23 h pratique |
| Offre 3 — Expert en automatisation et IA | Fondamentaux de l'automatisation, Maîtriser Make, Maîtriser Airtable, Maîtriser n8n, IA et agents, Projets professionnels, Professionnaliser son activité | ≈ 12 h lecture + ≈ 25 h pratique |

**Tarification :** le prix est une décision commerciale qui dépend de votre marché, de vos coûts et de la présence de vidéos/accompagnement. Pour démarrer, une approche courante est de proposer **trois paliers croissants** (Make < n8n avancé < Expert) et un **tarif équipe** par place avec correction de projets en option. À titre d'hypothèse de travail à tester auprès de vos clients, une fourchette de l'ordre de 190–290 € / 290–490 € / 590–990 € par apprenant est plausible pour des contenus de ce type **sans** vidéos ni coaching ; avec vidéos et accompagnement, les prix peuvent être sensiblement plus élevés. Ces chiffres sont des **hypothèses**, pas des références de marché : validez-les par quelques entretiens et un test de prix. Les prix s'affichent sur la page « Offres » via les variables `PRICE_MAKE`, `PRICE_N8N`, `PRICE_EXPERT`.

## 7. Architecture technique

```mermaid
flowchart LR
  A[Navigateur<br/>page unique HTML/JS] -->|JSON /api| B[Serveur Flask<br/>gunicorn]
  B --> C[(PostgreSQL / SQLite)]
  B --> D[content/*.py<br/>leçons, exercices, solutions]
  B --> E[grading.py<br/>correction côté serveur]
  B -.optionnel.-> F[API IA<br/>coach]
```

- **Front** : une page web unique (HTML/CSS/JavaScript sans framework), thème sombre/clair, mobile, accessible au clavier.
- **Back** : Flask + SQLAlchemy ; sessions par cookie signé ; protection CSRF par en-tête ; limitation des tentatives ; en-têtes de sécurité (CSP).
- **Correction côté serveur** : les solutions ne quittent jamais le serveur (testé automatiquement) ; le simulateur vérifie briques **et** réglages.
- **Données** : utilisateurs, organisations, progression, projets, attestations, examens, notes. Export et suppression des données depuis le profil (RGPD).
- **Rôles** : apprenant, responsable d'équipe (limité à son organisation), administrateur.
- **Déploiement** : `render.yaml` (service web + PostgreSQL). Marque blanche par variables d'environnement.
- **Qualité** : suite de tests automatisés (contenu, correction, sécurité, droits, offres, projets, attestations).
- **Évolutions suggérées** : paiement en ligne, e-mails transactionnels, éditeur de contenu en ligne, hébergement de vidéos, import de blueprints Make, vérification de scénarios réels via API.

