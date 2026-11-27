from .helpers import *

MODULES = [
module("m-n1", "n8n", "n8n : prise en main", "L'interface, les workflows, les nœuds, les exécutions : construire, tester et activer un premier workflow.", "🟠", "Débutant", [
lesson("n1-l1", "L'interface : workflows, nœuds, exécutions", 8, """
## Les mots d'n8n
- **Workflow** : l'ensemble du scénario (équivalent d'un « scénario » Make).
- **Nœud (node)** : une brique. Il y a des nœuds *déclencheurs* (Trigger) et des nœuds *d'action*.
- **Connexion** : le lien entre deux nœuds ; les données voyagent sur ce lien.
- **Item** : un paquet de données (un objet JSON). Un nœud reçoit une liste d'items et en renvoie une.
- **Exécution (execution)** : un passage complet du workflow ; la liste est dans l'onglet **Executions**.
- **Credential** : une connexion enregistrée à un outil (OAuth, clé API).

## L'écran
- **Canvas** au centre, bouton **+** pour ajouter un nœud.
- Double-clic sur un nœud : à gauche **Input** (ce qu'il reçoit), au milieu **Parameters**, à droite **Output**.
- **Execute workflow** pour tester tout ; **Execute step** pour tester un seul nœud.
- Interrupteur **Active** (en haut) : tant qu'il est éteint, les déclencheurs ne tournent pas en production.

## Éditeur ≠ production
Les tests faits dans l'éditeur utilisent des données d'essai. Une fois **Active**, le workflow tourne tout seul et ses exécutions apparaissent dans **Executions**.

> 💡 Ajoutez des **Sticky Notes** (post-it) sur le canvas pour documenter : qui a créé le workflow, à quoi il sert, qui prévenir en cas de panne.
""", [
 qcm("q-n1-1", "Dans n8n, comment s'appelle un paquet de données qui circule entre les nœuds ?", ["Un bundle", "Un item", "Une opération", "Un module"], 1, "n8n parle d'items (objets JSON). « Bundle » est le terme Make."),
 qcm("q-n1-2", "Où voit-on l'historique des passages d'un workflow actif ?", ["Dans l'onglet Executions", "Dans Credentials", "Dans les Sticky Notes", "Nulle part"], 0, "Executions liste chaque exécution avec son statut et ses données."),
 tf("q-n1-3", "Un workflow dont l'interrupteur « Active » est éteint continue de se déclencher automatiquement en production.", False, "Il faut l'activer ; seul le test manuel fonctionne sinon."),
 match("q-n1-4", "Associez les termes d'n8n à leur équivalent Make.", [("Workflow", "Scénario"), ("Node (nœud)", "Module"), ("Item", "Bundle"), ("Credential", "Connexion")], "Même concepts, vocabulaire différent."),
]),
lesson("n1-l2", "Premier workflow : formulaire → Google Sheets → e-mail", 10, """
## Le cas
Un employé remplit un formulaire de **demande de matériel**. On veut : enregistrer la demande dans un tableau, puis confirmer par e-mail.

## Pas à pas
1. **+** → *On form submission* (Form Trigger). Définissez les champs : Nom, E-mail, Matériel, Quantité.
2. **Execute step**, remplissez le formulaire de test : les données apparaissent en Output.
3. Ajoutez **Google Sheets › Append Row** : créez le credential (OAuth), choisissez le classeur et l'onglet, puis **Map Each Column Manually** et glissez les champs depuis Input vers les colonnes.
4. Ajoutez **Gmail › Send** : destinataire = `{{ $json["E-mail"] }}`, objet « Demande reçue », message avec le nom et le matériel.
5. Renommez chaque nœud avec un nom **parlant** (« Enregistrer la demande », « Confirmer à l'employé »).
6. **Execute workflow**, vérifiez le tableau et la boîte mail, puis activez.

## Les 4 réflexes
- **Renommer** les nœuds : `Google Sheets1` ne veut rien dire dans 6 mois.
- **Tester pas à pas** : un nœud à la fois.
- **Glisser-déposer** les champs plutôt que les retaper.
- **Ne jamais activer avant d'avoir vu un test réussi de bout en bout.**
""", [
 order("q-n1-5", "Remettez dans l'ordre la création du workflow.", ["Ajouter le déclencheur formulaire", "Tester le déclencheur avec des données d'essai", "Ajouter l'écriture dans Google Sheets", "Ajouter l'envoi de l'e-mail", "Tester de bout en bout puis activer"], "On valide chaque brique avant d'ajouter la suivante."),
 qcm("q-n1-6", "Pourquoi renommer les nœuds ?", ["Pour que le workflow tourne plus vite", "Pour que le workflow reste compréhensible par vous et par vos collègues", "C'est obligatoire techniquement", "Pour économiser des exécutions"], 1, "Un nom parlant fait gagner un temps énorme en maintenance."),
 expr("q-n1-7", "n8n", "Le formulaire renvoie le champ « E-mail ». Écrivez l'expression n8n qui lit ce champ pour le destinataire.", {"Nom": "Sofia Benali", "E-mail": "sofia@exemple.fr", "Matériel": "Écran 27 pouces", "Quantité": 1}, ['{{ $json["E-mail"] }}', "{{ $json['E-mail'] }}"], "Un champ avec un tiret, un espace ou un caractère spécial se lit avec des crochets : $json[\"E-mail\"].", "Les expressions n8n s'écrivent entre {{ et }} et commencent par $json."),
]),
lesson("n1-l3", "Tester, épingler des données, activer", 7, """
## Tester sans déranger
- **Execute step** : lance un seul nœud avec les données du nœud précédent.
- **Pin data** (épingler) : fige la sortie d'un nœud. Vous pouvez retravailler la suite **sans rappeler l'API** (pas de nouvel e-mail réel, pas de quota consommé).
- **Test URL vs Production URL** (Webhook) : l'URL *test* n'écoute que quand vous cliquez *Listen for test event* ; l'URL *production* est active quand le workflow est **Active**.

## Passer en production
1. Débrancher ou vider les données épinglées inutiles.
2. Vérifier les credentials (compte de service, pas votre compte perso).
3. Cliquer **Active**.
4. Surveiller **Executions** les premiers jours.

## Réexécuter
Dans **Executions**, on peut rejouer une exécution échouée après correction (*Retry*) : pratique quand un outil était en panne.
""", [
 qcm("q-n1-8", "À quoi sert « Pin data » ?", ["À sauvegarder le workflow", "À figer la sortie d'un nœud pour tester la suite sans refaire l'appel", "À partager le workflow", "À activer le workflow"], 1, "Très utile pour ne pas redéclencher un vrai e-mail ou consommer un quota API pendant la construction."),
 qcm("q-n1-9", "Votre webhook fonctionne en test mais pas depuis l'application externe. Cause la plus probable ?", ["L'application externe appelle l'URL de test alors que le workflow écoute la production (ou inversement)", "n8n est trop lent", "Le JSON est invalide", "Il manque un nœud IF"], 0, "Test URL et Production URL sont différentes ; la production n'écoute que si le workflow est actif."),
 tf("q-n1-10", "Après correction d'une panne chez un outil externe, on peut rejouer une exécution échouée depuis l'onglet Executions.", True, "Le bouton Retry rejoue l'exécution (attention aux doublons si une partie des actions a déjà eu lieu)."),
]),
]),
module("m-n2", "n8n", "n8n : données et expressions", "Items, JSON, expressions {{ }}, IF, Switch, Merge, Edit Fields, dates : maîtriser le cœur d'n8n.", "🧮", "Intermédiaire", [
lesson("n2-l1", "Items et JSON : comment n8n fait circuler les données", 9, """
## Un nœud travaille sur une LISTE d'items
Si un nœud reçoit 12 items (12 lignes d'un tableau), la plupart des nœuds s'exécutent **12 fois automatiquement**, une fois par item. **Pas besoin de boucle** pour le cas courant.

```json
[
  { "json": { "client": "Alpha", "montant": 450 } },
  { "json": { "client": "Beta",  "montant": 1800 } }
]
```
Chaque item contient `json` (les données) et parfois `binary` (un fichier : PDF, image).

## Quand a-t-on besoin d'une boucle ?
- Presque jamais pour appliquer la même action à chaque item.
- **Loop Over Items** sert à traiter par **petits lots** (respecter un quota d'API) ou à rejouer un sous-ensemble.
- **Split Out** transforme une liste *dans* un item (ex. `lignes[]`) en plusieurs items.
- **Aggregate** fait l'inverse : plusieurs items → un seul.

## Les nœuds de manipulation de listes
| Nœud | Rôle |
|---|---|
| Filter | garder les items qui respectent une condition |
| Sort / Limit | trier / garder les N premiers |
| Remove Duplicates | supprimer les doublons |
| Merge | combiner deux flux (par position ou par clé commune) |

> ⚠️ Si un nœud reçoit **0 item**, il ne s'exécute pas et le workflow s'arrête à cet endroit : ce n'est pas une erreur, mais attention aux notifications « fin de traitement » qui ne partiraient jamais.
""", [
 qcm("q-n2-1", "Un nœud Gmail › Send reçoit 25 items. Que fait-il par défaut ?", ["Envoie un seul e-mail", "S'exécute 25 fois (un e-mail par item)", "Plante", "Ignore 24 items"], 1, "Les nœuds traitent chaque item : 25 e-mails. Si l'on veut un seul e-mail récapitulatif, on utilise d'abord Aggregate."),
 qcm("q-n2-2", "Vous voulez UN seul e-mail récapitulatif contenant 25 lignes. Quel nœud placer avant Gmail ?", ["Split Out", "Aggregate", "Sort", "Wait"], 1, "Aggregate regroupe plusieurs items en un seul."),
 qcm("q-n2-3", "Que fait Split Out ?", ["Transforme une liste contenue dans un item en plusieurs items", "Divise le workflow en deux", "Supprime les doublons", "Envoie des SMS"], 0, "Ex. un item avec lignes[3] → 3 items."),
 tf("q-n2-4", "Pour traiter 12 lignes de tableau avec la même action, il faut toujours ajouter un nœud de boucle.", False, "n8n traite chaque item automatiquement. Loop Over Items sert surtout aux lots/quotas."),
 match("q-n2-5", "Associez le besoin au nœud n8n.", [("Garder les montants > 1000", "Filter"), ("Un seul item à partir de plusieurs", "Aggregate"), ("Supprimer les lignes en double", "Remove Duplicates"), ("Combiner deux flux par clé commune", "Merge")], "Chaque nœud a un rôle précis."),
]),
lesson("n2-l2", "Expressions {{ }} : lire et transformer les données", 11, """
## La syntaxe
Dans n'importe quel champ, passez en mode **Expression** et écrivez entre `{{` et `}}` :

| Besoin | Expression |
|---|---|
| Champ du nœud précédent | `{{ $json.email }}` |
| Champ avec caractère spécial | `{{ $json["E-mail"] }}` |
| Champ imbriqué | `{{ $json.fournisseur.nom }}` |
| Donnée d'un autre nœud | `{{ $('Webhook').item.json.body.id }}` |
| Maintenant / aujourd'hui | `{{ $now }}` / `{{ $today }}` |
| Majuscules / minuscules | `{{ $json.nom.toUpperCase() }}` |
| Enlever les espaces | `{{ $json.nom.trim() }}` |
| Valeur par défaut | `{{ $json.tel \\|\\| "N/A" }}` |
| Condition | `{{ $json.montant > 1000 ? "Validation" : "Auto" }}` |
| Calcul | `{{ $json.prix * $json.qte }}` |
| Longueur d'une liste | `{{ $json.lignes.length }}` |
| 7 jours plus tard | `{{ $now.plus({ days: 7 }).toFormat("yyyy-MM-dd") }}` |

## Bon à savoir
- C'est du **JavaScript** : tout ce qui marche en JS marche ici (`.slice()`, `.replace()`, `.includes()`…).
- Les dates utilisent **Luxon** : `$now.toFormat("dd/MM/yyyy")`.
- Le **sélecteur de variables** (panneau Input) écrit l'expression pour vous quand vous glissez un champ.
- Un champ qui n'existe pas donne `undefined` : testez avec `||` ou `?.` (`$json.client?.email`).
""", [
 expr("q-n2-6", "n8n", "Écrivez l'expression qui renvoie l'e-mail en minuscules.", {"email": "Sofia.BENALI@Exemple.FR", "nom": "Sofia"}, ["{{ $json.email.toLowerCase() }}", "{{ String($json.email).toLowerCase() }}"], "toLowerCase() est la méthode JavaScript standard.", "Méthode de chaîne JavaScript."),
 expr("q-n2-7", "n8n", "Écrivez l'expression qui renvoie « Validation » si le montant dépasse 1000, sinon « Auto ».", {"montant": 1800}, ['{{ $json.montant > 1000 ? "Validation" : "Auto" }}'], "Opérateur ternaire : condition ? valeurSiVrai : valeurSiFaux.", "condition ? a : b"),
 expr("q-n2-8", "n8n", "Écrivez l'expression qui renvoie le nom du fournisseur.", {"facture": "F-014", "fournisseur": {"nom": "Bureau Plus", "pays": "FR"}}, ["{{ $json.fournisseur.nom }}"], "On descend avec des points dans l'objet imbriqué.", "Deux niveaux."),
 expr("q-n2-9", "n8n", "Écrivez l'expression qui renvoie le total (prix × quantité).", {"prix": 12.5, "qte": 4}, ["{{ $json.prix * $json.qte }}"], "Les opérateurs JavaScript fonctionnent dans les expressions.", ""),
 expr("q-n2-10", "n8n", "Le téléphone peut être vide. Écrivez l'expression qui renvoie « N/A » dans ce cas.", {"nom": "Karim", "tel": ""}, ['{{ $json.tel || "N/A" }}', '{{ $json.tel ? $json.tel : "N/A" }}'], "L'opérateur || renvoie la valeur de droite si celle de gauche est vide.", "Opérateur « ou »."),
 expr("q-n2-11", "n8n", "Écrivez l'expression qui renvoie la date d'aujourd'hui + 7 jours au format 2025-03-31 (aaaa-mm-jj).", {}, ['{{ $now.plus({ days: 7 }).toFormat("yyyy-MM-dd") }}', '{{ $today.plus({ days: 7 }).toFormat("yyyy-MM-dd") }}'], "Luxon : plus({ days: 7 }) puis toFormat avec le motif yyyy-MM-dd.", "$now.plus(...)"),
 qcm("q-n2-12", "Quelle expression lit l'id envoyé dans le corps (body) du nœud nommé « Webhook » ?", ["{{ $json.body.id }}", "{{ $('Webhook').item.json.body.id }}", "{{ Webhook.id }}", "{{ $webhook.id }}"], 1, "On désigne un autre nœud par son nom avec $('Nom'). $json.body.id ne marche que si le nœud précédent est le webhook.", "Il faut nommer le nœud."),
]),
lesson("n2-l3", "IF, Switch, Merge, Edit Fields", 9, """
## IF et Switch
- **IF** : deux sorties, *true* et *false*. Exemple : montant > 1000 → approbation ; sinon → enregistrement direct.
- **Switch** : plusieurs sorties (route 0, 1, 2…) + sortie **Fallback**. Exemple : classer les e-mails par catégorie (Facture, RH, Autre).
- **Toujours prévoir la sortie par défaut** (Fallback / false) : un item qui ne rentre dans aucune case disparaît silencieusement sinon.

## Merge
Combine deux flux. Modes les plus utiles :
- **Append** : mettre bout à bout.
- **Combine › By Matching Fields** : « jointure » sur un champ commun (ex. `email`).
- **Combine › By Position** : ligne 1 avec ligne 1.

## Edit Fields (Set)
Crée, renomme ou supprime des champs. **« Include Other Input Fields » désactivé** = on ne garde que les champs utiles : parfait pour nettoyer les données avant d'écrire dans un outil.

> 💡 Dans un workflow propre, il y a **un Edit Fields juste après le déclencheur** qui standardise les noms de champs (`montant`, `fournisseur`, `date`), ensuite tout le reste n'utilise que ces noms. Si l'outil source change, vous ne corrigez qu'un seul endroit.
""", [
 qcm("q-n2-13", "Un item ne correspond à aucune règle d'un Switch qui n'a pas de Fallback. Que se passe-t-il ?", ["Il part vers la première route", "Il n'est traité par aucune branche et disparaît silencieusement", "n8n envoie une alerte automatiquement", "Il est dupliqué"], 1, "Toujours configurer la sortie Fallback (et la rendre visible : alerte ou log)."),
 qcm("q-n2-14", "Quel mode du nœud Merge fait une « jointure » sur un champ commun ?", ["Append", "Combine › By Matching Fields", "Choose Branch", "Wait"], 1, "C'est l'équivalent d'un RECHERCHEV : on rapproche deux flux par une clé (email, id…)."),
 qcm("q-n2-15", "Pourquoi placer un Edit Fields juste après le déclencheur ?", ["Pour ralentir le workflow", "Pour standardiser les noms de champs et ne garder que l'utile", "Pour activer le workflow", "Ce n'est pas utile"], 1, "Un seul point d'adaptation si la source change."),
 tf("q-n2-16", "Un nœud IF a toujours exactement deux sorties : true et false.", True, "Pour plus de deux chemins, utiliser Switch."),
]),
lesson("n2-l4", "Code node, dates et pièces jointes", 9, """
## Le nœud Code
Quand aucune expression ne suffit, le nœud **Code** (JavaScript ou Python) permet d'écrire quelques lignes :
```javascript
// Mode « Run Once for All Items »
const items = $input.all();
return items.map(i => ({ json: { ...i.json, ttc: +(i.json.ht * 1.2).toFixed(2) } }));
```
- **Run Once for All Items** : le code voit tous les items.
- **Run Once for Each Item** : le code tourne par item (`$json` accessible directement).
- Retour attendu : un tableau d'objets `{ json: { ... } }`.

> ⚠️ Règle : **expression d'abord, Edit Fields ensuite, Code en dernier recours**. Plus c'est visuel, plus vos collègues pourront maintenir.

## Dates
- Nœud **Date & Time** : ajouter/soustraire une durée, formater, extraire le mois…
- Fuseau : réglez **Settings › Timezone** du workflow (Europe/Paris) sinon un déclencheur « 8 h » peut partir à une autre heure.

## Pièces jointes (binary)
Les fichiers voyagent dans `binary` (`data` par défaut). Pour envoyer une pièce jointe Gmail ou téléverser sur Drive, indiquez le nom de la propriété binaire (`data`). Pour lire le texte d'un PDF : nœud **Extract From File › Extract from PDF**.
""", [
 qcm("q-n2-17", "Dans quel ordre privilégier les moyens de transformer des données ?", ["Code, puis Edit Fields, puis expression", "Expression, puis Edit Fields, puis Code en dernier recours", "Toujours Code", "Peu importe"], 1, "Plus visuel = plus maintenable."),
 qcm("q-n2-18", "Un workflow doit partir « à 8 h » mais part à 7 h en hiver. Que vérifier ?", ["Le fuseau horaire (Timezone) dans les paramètres du workflow", "Le nombre d'items", "Le nom du nœud", "La clé API"], 0, "Réglez Europe/Paris dans les Settings du workflow (et de l'instance)."),
 qcm("q-n2-19", "Où se trouvent les fichiers (PDF, images) qui circulent entre nœuds ?", ["Dans json", "Dans binary", "Dans credentials", "Dans le nom du nœud"], 1, "Les données de fichier sont dans la propriété binary de l'item."),
 fill("q-n2-20", "Le nœud Code doit renvoyer un {0} d'objets de la forme { {1}: {...} }.", [(["tableau", "texte", "nombre"], 0), (["json", "data", "item"], 0)], "Return [{ json: {...} }]."),
]),
]),
module("m-n3", "n8n", "n8n : connecteurs administratifs", "Gmail, Google Sheets, Drive, Webhook, HTTP Request, Schedule, Wait et approbations.", "🔌", "Intermédiaire", [
lesson("n3-l1", "Gmail, Google Sheets et Drive : le trio administratif", 10, """
## Gmail
- **Gmail Trigger** : nouveaux e-mails (filtre par libellé, expéditeur, avec pièces jointes → *Download Attachments*).
- **Gmail › Send** : envoie un e-mail. Préférez **un libellé dédié** (ex. `Factures`) comme filtre : le trigger ne ramasse que ce qui vous intéresse.
- **Gmail › Add Label / Mark as Read** : à la fin du traitement, marquez l'e-mail comme traité pour éviter un double traitement.

## Google Sheets
- **Append Row** : ajouter une ligne en fin de tableau.
- **Append or Update Row** : met à jour si la clé existe, sinon ajoute. **Excellente protection contre les doublons.**
- **Get Row(s)** avec filtres : lire des lignes (ex. statut = « À relancer »).
- **Update Row** : cibler une ligne par une **colonne clé** (id, numéro de facture) — jamais par numéro de ligne, qui change dès qu'on trie.

## Google Drive
- **Upload** : envoyer un fichier (propriété binaire `data`).
- **Create Folder** puis Upload : un dossier par client ou par mois.
- Nommer les fichiers de façon **normalisée** : `2025-03_BureauPlus_F-014.pdf`.

> 💡 Le tableau Google Sheets est la « base de données du pauvre » idéale pour une équipe administrative : visible de tous, éditable à la main, et n8n/Make peuvent le lire.
""", [
 qcm("q-n3-1", "Quelle opération Sheets évite de créer des doublons si le workflow part deux fois ?", ["Append Row", "Append or Update Row (avec colonne clé)", "Delete Row", "Clear Sheet"], 1, "Elle met à jour la ligne existante au lieu d'en ajouter une nouvelle (idempotence)."),
 qcm("q-n3-2", "Pourquoi cibler une ligne par une colonne clé plutôt que par son numéro ?", ["Le numéro de ligne change dès qu'on trie ou insère", "C'est plus long", "Sheets n'a pas de numéros", "C'est interdit"], 0, "Une clé stable (n° de facture, id) évite de modifier la mauvaise ligne."),
 qcm("q-n3-3", "Comment éviter de traiter deux fois le même e-mail ?", ["Le supprimer", "Lui ajouter un libellé « Traité » ou le marquer comme lu à la fin", "Redémarrer n8n", "Ne rien faire"], 1, "Un marqueur de fin de traitement + un filtre qui l'exclut."),
 tf("q-n3-4", "Un nom de fichier normalisé (date + fournisseur + numéro) facilite l'archivage et la recherche.", True, "Et permet de détecter les doublons."),
]),
lesson("n3-l2", "Webhook et HTTP Request", 10, """
## Webhook (recevoir)
- Génère une URL : `https://votre-n8n/webhook/xxxx`.
- Choisissez la **méthode** (POST le plus souvent) et **Respond** :
  - *Immediately* : répond tout de suite « reçu » (l'appelant n'attend pas) ;
  - *Using 'Respond to Webhook' node* : répond **à la fin**, avec un résultat (utile pour une API interne).
- **Sécurité** : activez une **Authentication** (Header Auth ou Basic) et partagez le secret uniquement avec l'appelant. Une URL de webhook non protégée peut être appelée par n'importe qui.
- Les données reçues sont dans `body` : `{{ $json.body.email }}`. Les en-têtes dans `headers`, les paramètres d'URL dans `query`.

## HTTP Request (appeler)
Pour toute API sans connecteur :
1. **Method** (GET/POST…), **URL**.
2. **Authentication** : *Predefined Credential Type* ou *Generic* → choisissez/creéz un credential.
3. **Send Body** (JSON) pour POST ; **Query Parameters** pour filtrer.
4. **Options › Pagination** si l'API renvoie plusieurs pages ; **Options › Batching** pour ne pas dépasser le quota.

> ⚠️ Une clé API écrite dans l'URL (`?api_key=...`) apparaît dans les logs et l'historique d'exécution. Utilisez toujours un credential.

## Importer une requête
Collez une commande `curl` dans le nœud HTTP Request (*Import cURL*) : n8n remplit la configuration pour vous.
""", [
 qcm("q-n3-5", "Comment sécuriser un webhook n8n appelé par un outil externe ?", ["Ne rien faire, l'URL est secrète", "Activer une authentification (Header/Basic) sur le nœud Webhook", "Le renommer", "Le désactiver"], 1, "Une URL peut fuiter ; une authentification par secret partagé protège."),
 qcm("q-n3-6", "L'appelant doit recevoir le résultat du traitement dans la réponse HTTP. Quelle configuration ?", ["Respond « Immediately »", "Respond « Using Respond to Webhook node »", "Aucune réponse", "Schedule Trigger"], 1, "Le nœud Respond to Webhook renvoie la réponse finale."),
 expr("q-n3-7", "n8n", "Le webhook reçoit {\"email\": ...} dans le corps. Écrivez l'expression qui lit l'e-mail.", {"body": {"email": "a@b.fr", "nom": "Aya"}, "headers": {}, "query": {}}, ["{{ $json.body.email }}"], "Les données POST sont sous body.", "body"),
 qcm("q-n3-8", "L'API renvoie 100 résultats par page et il y en a 450. Que configurer dans HTTP Request ?", ["Rien", "Options › Pagination", "Un nœud Wait", "Un nœud IF"], 1, "La pagination enchaîne les appels pour récupérer toutes les pages."),
]),
lesson("n3-l3", "Schedule, Wait et approbations humaines", 9, """
## Schedule Trigger
Intervalles (toutes les 15 minutes), heures fixes (tous les jours à 8 h), jours (lundi–vendredi) ou expression **Cron**. Idéal pour : relances de factures, rapports hebdomadaires, rappels de contrats.

## Wait
Met le workflow **en pause** : durée fixe, date précise ou **réception d'un appel externe (webhook)**. Pendant la pause, le workflow ne consomme pas de ressource.

## Approbation par un humain
Opération **Send and Wait for Response** (Gmail, Slack, Telegram…) :
1. n8n envoie un message avec des boutons **Approuver / Refuser**.
2. Le workflow attend.
3. La réponse arrive, puis un **IF** ou **Switch** oriente la suite.

Option de **délai maximum** : « si pas de réponse sous 48 h → relancer ou escalader ».

## Modèle de processus « validation »
`Déclencheur → vérifier les règles → demander l'approbation → si approuvé : agir + notifier → si refusé : notifier + archiver`

> 💡 Mettre un humain dans la boucle pour les actions **irréversibles ou sensibles** (paiement, suppression, contrat) est un signe de maturité, pas de faiblesse.
""", [
 qcm("q-n3-9", "Quel nœud permet d'attendre la réponse d'un manager (Approuver/Refuser) avant de continuer ?", ["Schedule Trigger", "Gmail/Slack › Send and Wait for Response", "Merge", "Set"], 1, "Le message contient des boutons ; le workflow reprend à la réponse."),
 qcm("q-n3-10", "Que prévoir si le manager ne répond jamais ?", ["Rien", "Un délai maximum avec relance ou escalade", "Supprimer la demande", "Redémarrer le serveur"], 1, "Sinon la demande reste bloquée indéfiniment."),
 order("q-n3-11", "Remettez dans l'ordre le workflow de validation.", ["Déclencheur (nouvelle demande)", "Vérifier les règles", "Envoyer la demande d'approbation et attendre", "Orienter selon la réponse (IF)", "Agir et notifier le demandeur"], "Validation = règles → humain → action."),
 fill("q-n3-12", "Pour un rapport chaque lundi à 8 h, on utilise un nœud {0} ; pour attendre 3 jours avant une relance, un nœud {1}.", [(["Schedule Trigger", "Webhook", "Merge"], 0), (["Wait", "IF", "Set"], 0)], "Schedule démarre, Wait met en pause."),
]),
]),
module("m-n4", "n8n", "n8n : fiabilité et production", "Gestion des erreurs, retry, workflows d'erreur, sous-workflows, sécurité, sauvegardes et auto-hébergement.", "🛡️", "Avancé", [
lesson("n4-l1", "Gérer les erreurs : retry, Continue, workflow d'erreur", 11, """
## Les erreurs arrivent
API en panne, quota dépassé, champ vide, jeton expiré… Un scénario professionnel **prévoit** l'erreur au lieu de la subir.

## Trois niveaux de défense
1. **Au niveau du nœud (Settings)**
   - **Retry On Fail** : réessayer N fois avec un délai (parfait pour un 429 ou une coupure réseau).
   - **On Error** : *Stop Workflow* (défaut) · *Continue* · *Continue (using error output)* → une **sortie d'erreur** dédiée pour traiter proprement l'item fautif.
2. **Au niveau du workflow** : **Settings › Error Workflow** désigne un autre workflow, déclenché par un **Error Trigger**, qui prévient l'équipe (Slack/e-mail) avec le nom du workflow, l'erreur et le lien vers l'exécution.
3. **Avant même l'erreur** : valider les données (IF « champ vide ? », « pièce jointe présente ? »).

## Stop and Error
Nœud **Stop and Error** : fait échouer volontairement le workflow avec un message clair quand une règle métier est violée (« Montant négatif »).

## Un workflow d'erreur minimal
`Error Trigger → Slack/Gmail : « Workflow {{ $json.workflow.name }} en erreur : {{ $json.execution.error.message }} — {{ $json.execution.url }} »`

> ⚠️ Ne mettez pas *Continue* partout pour « éviter les erreurs » : vous cacheriez des pannes réelles. Continuez **et** journalisez/alertez.
""", [
 qcm("q-n4-1", "Un nœud échoue de temps en temps à cause d'un quota (429). Quel réglage ?", ["Retry On Fail avec un délai", "Supprimer le nœud", "Mettre l'item en pause", "Désactiver le workflow"], 0, "Réessayer après un délai résout les erreurs temporaires."),
 qcm("q-n4-2", "Comment être prévenu dès qu'un workflow échoue, quel qu'il soit ?", ["Regarder Executions toutes les heures", "Configurer un Error Workflow avec un Error Trigger qui notifie l'équipe", "Rien n'est possible", "Activer 'Continue' partout"], 1, "Un workflow d'erreur centralisé envoie l'alerte (nom, erreur, lien)."),
 tf("q-n4-3", "Activer « Continue » sur tous les nœuds est une bonne façon de supprimer les erreurs.", False, "Cela masque les pannes. On continue seulement avec une sortie d'erreur traitée ou une alerte."),
 qcm("q-n4-4", "À quoi sert le nœud Stop and Error ?", ["Arrêter le serveur", "Faire échouer volontairement avec un message métier clair", "Supprimer les erreurs", "Attendre"], 1, "Il rend visibles les violations de règles dans Executions et déclenche l'Error Workflow."),
 debug("q-n4-5", "n8n", "Un workflow de relance de factures envoie parfois la même relance deux fois. Observez-le puis corrigez.", ["Schedule Trigger (tous les jours)", "Google Sheets › Get Row(s) (statut = « À relancer »)", "Gmail › Send (relance au client)", "(aucune mise à jour du statut)"], 3, ["Ajouter un nœud Wait de 1 minute", "Mettre à jour le statut en « Relancé » après l'envoi", "Passer le déclencheur en toutes les minutes", "Supprimer le filtre sur le statut"], 1, "Sans mise à jour du statut, la ligne reste « À relancer » et la relance repart au prochain passage. Le marqueur de traitement est la clé de l'idempotence.", "Que se passe-t-il à la fin de l'envoi ?"),
]),
lesson("n4-l2", "Sous-workflows et organisation", 8, """
## Pourquoi découper
Un workflow de 40 nœuds est illisible. Découpez en **sous-workflows** réutilisables avec le nœud **Execute Workflow**.

## Exemples de sous-workflows
- « Notifier l'équipe » (Slack + e-mail) appelé par 10 workflows ;
- « Normaliser une facture » (extraction + contrôle) ;
- « Écrire dans le journal d'audit ».

## Règles d'équipe
- **Convention de nom** : `[Dép.] Action – Objet` → `[Finance] Archiver – Factures fournisseurs`.
- **Tags** par département et par criticité.
- **Sticky Note** de documentation (objectif, propriétaire, que faire en cas d'erreur).
- **Dossiers / projets** pour séparer les équipes (selon l'offre).
- **Export JSON** du workflow dans un dépôt Git ou un dossier partagé = sauvegarde et historique.

> 💡 Testez toujours une modification sur une **copie** du workflow avant de toucher à la version active.
""", [
 qcm("q-n4-6", "Quel nœud appelle un autre workflow ?", ["Merge", "Execute Workflow", "Webhook", "Wait"], 1, "Il permet de factoriser des briques réutilisables."),
 qcm("q-n4-7", "Quelle convention de nom est la plus utile ?", ["Workflow 1, Workflow 2…", "[Finance] Archiver – Factures fournisseurs", "Mon test final", "Nouveau (copie) (copie)"], 1, "Département + action + objet : on sait immédiatement quoi/qui."),
 tf("q-n4-8", "On peut sauvegarder un workflow en l'exportant en JSON.", True, "L'export JSON (ou une sauvegarde de la base) est la base de votre plan de reprise."),
]),
lesson("n4-l3", "Sécurité, auto-hébergement et sauvegardes", 10, """
## Cloud ou auto-hébergé ?
- **n8n Cloud** : rien à installer, mises à jour gérées. Facturation par exécutions.
- **Auto-hébergé** (Docker) : vos données restent chez vous ; coûts d'infrastructure ; **vous** gérez sécurité, mises à jour, sauvegardes. Vérifiez que la licence correspond à votre usage (usage interne vs revente).

## Checklist de production auto-hébergée
1. **HTTPS** obligatoire (reverse proxy : Caddy, Traefik, Nginx).
2. **Base PostgreSQL** (plutôt que SQLite) pour les usages sérieux.
3. **Clé de chiffrement** (`N8N_ENCRYPTION_KEY`) sauvegardée **séparément** : sans elle les credentials sont perdus.
4. **Sauvegardes** automatiques de la base + export des workflows, **restauration testée**.
5. **Mises à jour** planifiées (tester sur une copie).
6. **Authentification** + droits par rôle ; pas d'accès public à l'éditeur.
7. **Purge des exécutions** (EXECUTIONS_DATA_PRUNE) : les données personnelles ne doivent pas rester éternellement.
8. Surveillance : alertes si le service tombe.

## RGPD en bref
- Minimiser les données traitées.
- Éviter d'envoyer des données personnelles à des services IA sans accord / contrat adapté.
- Documenter dans le **registre des traitements**.
- Durée de conservation : régler la purge des exécutions.
""", [
 qcm("q-n4-9", "Que se passe-t-il si vous perdez la clé de chiffrement d'une instance n8n auto-hébergée ?", ["Rien", "Les credentials enregistrés ne peuvent plus être déchiffrés", "Les workflows deviennent plus rapides", "Les exécutions sont dupliquées"], 1, "Sauvegardez N8N_ENCRYPTION_KEY séparément et en lieu sûr."),
 qcm("q-n4-10", "Une sauvegarde est vraiment fiable quand…", ["Elle est faite chaque année", "Sa restauration a été testée", "Elle est stockée sur le même serveur", "Elle est silencieuse"], 1, "Une sauvegarde jamais restaurée est une hypothèse, pas une sauvegarde."),
 qcm("q-n4-11", "Pourquoi purger régulièrement l'historique des exécutions ?", ["Pour ralentir n8n", "Pour limiter la taille de la base et la conservation de données personnelles", "Pour supprimer les workflows", "Aucune raison"], 1, "Les exécutions contiennent les données traitées : RGPD + performance."),
 tf("q-n4-12", "Un éditeur n8n auto-hébergé peut rester exposé en HTTP sans authentification tant que personne ne connaît l'adresse.", False, "HTTPS + authentification sont indispensables."),
]),
]),
]
