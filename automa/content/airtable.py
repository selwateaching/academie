from .helpers import *

MODULES = [
module("m-at1", "airtable", "Airtable : concevoir sa base de données", "Bases, tables, enregistrements, types de champs et relations : la mémoire de toutes vos automatisations.", "🗃️", "Débutant", [
lesson("at1-l1", "Pourquoi Airtable : un tableur qui se comporte comme une base de données", 9, """
## Le problème des tableurs
Un tableur mélange tout dans un grand tableau : les clients, leurs commandes, leurs factures. Résultat : le même nom de client recopié 40 fois, des fautes de frappe, des chiffres qui ne se recoupent pas.

## Les mots d'Airtable
- **Base** : un projet complet (ex. « Gestion commerciale »). Elle contient plusieurs tables.
- **Table** : une liste d'un seul type d'objet (Clients, Commandes, Produits).
- **Enregistrement (record)** : une ligne = un objet (un client).
- **Champ (field)** : une colonne = une information typée (e-mail, date, montant…). Le **premier champ** (champ principal) nomme l'enregistrement.
- **Vue (view)** : une manière d'afficher la même table (grille, kanban, calendrier, formulaire…) sans copier les données.
- **Interface** : un écran sur mesure construit sur vos données, pour l'équipe ou les clients.

## Pourquoi c'est idéal pour automatiser
- Chaque champ a un **type** : l'automatisation sait qu'une date est une date.
- Les tables sont **reliées** entre elles : on corrige une information à un seul endroit.
- Make et n8n disposent de connecteurs Airtable ; une API permet aussi de lire et d'écrire.
- Les humains voient et corrigent les données dans une interface claire.

> 💡 Règle d'or : **une table = un type d'objet**. Si vous hésitez, demandez-vous « de quoi parle chaque ligne ? ».
""", [
 match("q-at-1", "Associez chaque terme d'Airtable à sa définition.", [("Base", "Un projet complet qui contient plusieurs tables"), ("Table", "Une liste d'un seul type d'objet"), ("Enregistrement", "Une ligne : un objet précis"), ("Champ", "Une colonne : une information typée"), ("Vue", "Une manière d'afficher les mêmes données")], "Une base contient des tables ; une table contient des enregistrements décrits par des champs ; une vue filtre ou présente sans copier."),
 qcm("q-at-2", "Dans une base de gestion commerciale, quelle organisation est la meilleure ?", ["Une seule table « Tout » avec clients, commandes et produits mélangés", "Une table Clients, une table Commandes, une table Produits", "Une table par mois", "Une table par commercial et par client"], 1, "Une table = un type d'objet. Les liens entre tables évitent les doublons.", "De quoi parle chaque ligne ?"),
 tf("q-at-3", "Une vue Airtable crée une copie des données.", False, "Une vue ne copie rien : elle affiche autrement (filtre, tri, regroupement) les mêmes enregistrements."),
 qcm("q-at-4", "Quel est le rôle du champ principal (première colonne) ?", ["Il contient obligatoirement un nombre", "Il donne son nom à chaque enregistrement et sert à le retrouver", "Il stocke les pièces jointes", "Il n'a aucun rôle"], 1, "C'est l'étiquette de l'enregistrement, utilisée notamment quand on le lie depuis une autre table."),
]),
lesson("at1-l2", "Choisir le bon type de champ", 9, """
## Pourquoi le type compte
Le type de champ détermine ce que l'on peut faire : trier par date, additionner des montants, filtrer sur un statut, envoyer un e-mail à une adresse. Un montant saisi en « texte » ne s'additionne pas.

## Les types les plus utiles
| Besoin | Type de champ |
|---|---|
| Nom, référence | Texte sur une ligne |
| Commentaire long | Texte long |
| Statut (À faire / En cours / Terminé) | Sélection unique |
| Plusieurs étiquettes | Sélection multiple |
| Montant en euros | Devise |
| Quantité | Nombre |
| Date de rendez-vous | Date (avec ou sans heure) |
| Oui / non | Case à cocher |
| Adresse e-mail, téléphone, lien | E-mail · Téléphone · URL |
| Facture PDF | Pièce jointe |
| Relier à une autre table | Lien vers un autre enregistrement |
| Calcul automatique | Formule |
| Récupérer une info d'une table liée | Recherche (lookup) |
| Total des lignes liées | Cumul (rollup) |
| Numéro unique | Numérotation automatique |
| Date de création | Date de création (champ automatique) |

## Pour l'automatisation
- Un **statut en sélection unique** (et non en texte libre) évite les fautes de frappe : `Relancée` ≠ `relancee`.
- Un champ **« Traité »** (case à cocher) ou « Dernière relance » (date) permet d'éviter les doublons.
- Une **numérotation automatique** donne une clé stable pour retrouver un enregistrement.
""", [
 match("q-at-5", "Associez le besoin au type de champ le plus adapté.", [("Statut d'une commande (3 valeurs possibles)", "Sélection unique"), ("Montant d'une facture", "Devise"), ("Date du rendez-vous", "Date"), ("PDF de la facture", "Pièce jointe"), ("Total des commandes d'un client", "Cumul (rollup)")], "Chaque besoin a un type dédié : cela garantit des données propres et exploitables."),
 qcm("q-at-6", "Pourquoi utiliser une « sélection unique » pour le statut plutôt qu'un texte libre ?", ["C'est plus joli", "Cela évite les variantes de saisie (« Relancée », « relancee ») qui cassent les filtres et les automatisations", "Cela ralentit Airtable", "Ce n'est pas utile"], 1, "Les automatisations filtrent sur des valeurs exactes : un menu garantit des valeurs cohérentes."),
 qcm("q-at-7", "Quel champ donne une clé unique et stable pour retrouver un enregistrement ?", ["Le nom du client", "Une numérotation automatique", "La date du jour", "Le dernier champ de la table"], 1, "Un nom peut changer ou exister en double ; un numéro automatique est unique."),
 fill("q-at-8", "Un montant se saisit dans un champ de type {0}, une adresse mail dans un champ {1}, et un oui/non dans une {2}.", [(["Devise", "Texte long", "Pièce jointe"], 0), (["E-mail", "Nombre", "Formule"], 0), (["case à cocher", "pièce jointe", "date"], 0)], "Le bon type active les contrôles et les calculs."),
]),
lesson("at1-l3", "Relations entre tables : lier, rechercher, cumuler", 11, """
## Le champ « Lien vers un autre enregistrement »
Au lieu de recopier « Dupont SARL » dans chaque commande, on **lie** la commande à la fiche client. Le nom n'existe qu'à un seul endroit.

## Trois champs qui exploitent les liens
- **Lien (Linked record)** : crée la relation (une commande → un client ; un client → plusieurs commandes).
- **Recherche (Lookup)** : affiche dans la commande une information de la fiche liée (e-mail du client).
- **Cumul (Rollup)** : calcule à partir des lignes liées (somme des commandes d'un client, nombre, maximum de dates…).
- **Nombre (Count)** : compte les enregistrements liés.

## Exemple : facturation
- Table **Clients** : Nom, E-mail, Total facturé (cumul), Nb de commandes (nombre).
- Table **Commandes** : N° (numérotation auto), Client (lien), E-mail (recherche), Montant (devise), Statut (sélection unique).
- Table **Produits** et table **Lignes de commande** pour le détail.

## Pourquoi c'est vital pour les scénarios
- Un seul endroit à corriger si l'e-mail d'un client change.
- Les calculs (totaux, soldes de congés, stocks) se mettent à jour tout seuls.
- Make et n8n lisent l'identifiant de l'enregistrement lié pour créer la bonne relation.

> ⚠️ Dans une API ou un connecteur, un champ lié se renseigne avec **l'identifiant (recXXXX) de l'enregistrement lié**, pas avec son nom.
""", [
 qcm("q-at-9", "Une commande doit afficher l'e-mail du client lié. Quel type de champ utiliser ?", ["Lien", "Recherche (lookup)", "Cumul (rollup)", "Numérotation automatique"], 1, "Le lookup remonte une information de l'enregistrement lié."),
 qcm("q-at-10", "Pour afficher dans la fiche client le total de toutes ses commandes, on utilise…", ["Une recherche (lookup)", "Un cumul (rollup) avec SUM", "Un texte long", "Une vue calendrier"], 1, "Le rollup agrège les valeurs des enregistrements liés (somme, nombre, minimum, maximum…)."),
 debug("q-at-11", "airtable", "Un commercial recopie à la main le nom du client dans chaque commande. Il y a trois variantes du même client (Dupont, DUPONT SARL, dupond). Corrigez.", ["Table « Commandes » avec le champ Client en texte libre", "Aucune table « Clients »", "Totaux calculés à la main dans un tableur"], 1, ["Créer une table Clients et lier chaque commande à la fiche client", "Interdire les majuscules", "Ajouter une colonne « Doublon ? »", "Supprimer les anciennes commandes"], 0, "Sans table Clients ni lien, chaque variante est un client différent. La relation garantit une seule fiche par client.", "Où l'information client devrait-elle vivre ?"),
 order("q-at-12", "Remettez dans l'ordre la méthode pour modéliser une base.", ["Lister les types d'objets (clients, commandes, produits)", "Créer une table par type d'objet", "Définir les champs et leurs types", "Relier les tables par des champs de lien", "Ajouter les formules, cumuls et vues"], "On pense objets d'abord, relations ensuite, calculs en dernier."),
 tf("q-at-13", "Dans une API ou un scénario, un champ lié se renseigne avec le nom de l'enregistrement lié.", False, "On utilise l'identifiant de l'enregistrement (recXXXX), car les noms peuvent être en double."),
]),
]),
module("m-at2", "airtable", "Airtable : formules, vues, formulaires et interfaces", "Calculer, filtrer, collecter et présenter : rendre sa base utilisable par toute l'équipe.", "🧮", "Intermédiaire", [
lesson("at2-l1", "Les formules Airtable", 11, """
## Principe
Un champ **Formule** calcule une valeur à partir des autres champs de la même ligne. Les champs se désignent entre **accolades** : `{Montant}`.

| Besoin | Formule |
|---|---|
| Condition | `IF({Montant} > 1000, "Validation", "Auto")` |
| Assembler du texte | `{Prénom} & " " & {Nom}` |
| Minuscules | `LOWER({Email})` |
| Enlever les espaces | `TRIM({Nom})` |
| Calcul | `{Quantité} * {Prix}` |
| Date + 30 jours | `DATEADD(TODAY(), 30, "days")` |
| Date au format français | `DATETIME_FORMAT({Date}, "DD/MM/YYYY")` |
| Jours écoulés | `DATETIME_DIFF(TODAY(), {Date}, "days")` |
| Échéance dépassée ? | `IS_BEFORE({Échéance}, TODAY())` |
| Joindre une liste | `ARRAYJOIN({Produits}, ", ")` |

## À retenir
- Les arguments sont séparés par des **virgules**, les textes entre guillemets.
- Les fonctions s'écrivent en **majuscules** et s'imbriquent.
- Une formule peut servir de **drapeau** : « À relancer » = `IF(AND({Statut}="Envoyée", IS_BEFORE({Échéance}, TODAY())), "Oui", "Non")`, que Make ou n8n lit ensuite.
- Le **mode d'emploi officiel** des fonctions est dans l'aide d'Airtable : vérifiez la syntaxe exacte avant de l'utiliser en production.
""", [
 expr("q-at-14", "airtable", "Écrivez la formule qui renvoie « Validation » si le montant dépasse 1000, sinon « Auto ».", {"Montant": 1800}, ['IF({Montant} > 1000, "Validation", "Auto")'], "IF(condition, siVrai, siFaux).", "Fonction IF."),
 expr("q-at-15", "airtable", "Écrivez la formule qui assemble le prénom et le nom séparés par un espace.", {"Prénom": "Sofia", "Nom": "Benali"}, ['{Prénom} & " " & {Nom}', 'CONCATENATE({Prénom}, " ", {Nom})'], "L'opérateur & assemble des textes ; CONCATENATE fait la même chose.", "Opérateur &."),
 expr("q-at-16", "airtable", "Écrivez la formule qui renvoie la date d'aujourd'hui + 30 jours.", {}, ['DATEADD(TODAY(), 30, "days")'], "DATEADD(date, nombre, unité).", "TODAY()."),
 expr("q-at-17", "airtable", "Écrivez la formule qui renvoie le total (Quantité × Prix).", {"Quantité": 4, "Prix": 12.5}, ["{Quantité} * {Prix}"], "Les opérateurs arithmétiques fonctionnent sur les champs numériques.", ""),
 expr("q-at-18", "airtable", "Écrivez la formule qui renvoie « À réapprovisionner » si le stock est inférieur au seuil, sinon « OK ».", {"Stock": 3, "Seuil": 5}, ['IF({Stock} < {Seuil}, "À réapprovisionner", "OK")'], "On compare deux champs dans la condition du IF.", ""),
 expr("q-at-19", "airtable", "Écrivez la formule qui renvoie la date au format 31/03/2025 (jj/mm/aaaa).", {"Date": "2025-03-31"}, ['DATETIME_FORMAT({Date}, "DD/MM/YYYY")'], "DATETIME_FORMAT(date, motif).", ""),
 expr("q-at-20", "airtable", "Écrivez la formule qui indique si l'échéance est dépassée (avant aujourd'hui).", {"Échéance": "2025-01-15"}, ["IS_BEFORE({Échéance}, TODAY())"], "IS_BEFORE(date1, date2) renvoie vrai si date1 est antérieure à date2.", ""),
 qcm("q-at-21", "Comment désigne-t-on un champ dans une formule Airtable ?", ["Entre parenthèses (Montant)", "Entre accolades {Montant}", "Entre crochets [Montant]", "Avec un dollar $Montant"], 1, "Les noms de champs s'écrivent entre accolades : {Montant}."),
]),
lesson("at2-l2", "Vues, filtres, tri et regroupements", 8, """
## Une table, plusieurs vues
Une **vue** montre les mêmes enregistrements autrement :
- **Grille** : le tableau classique, avec filtres, tris, regroupements, champs masqués.
- **Formulaire** : un formulaire de saisie qui crée des enregistrements.
- **Kanban** : des colonnes par statut, que l'on fait glisser.
- **Calendrier** : selon un champ date (rendez-vous, échéances).
- **Galerie** : des fiches visuelles (produits, profils).
- **Chronologie / Gantt** : planning de projets.
- **Liste** : une présentation compacte.

## Filtres : la clé des automatisations
Une vue filtrée « **Factures à relancer** » (Statut = Envoyée **et** Échéance avant aujourd'hui) devient une **source de données** parfaite pour Make ou n8n : le scénario lit simplement cette vue au lieu de refaire le filtre lui-même.

## Bonnes pratiques
- Nommer les vues par leur **but** (« À relancer », « Cette semaine »).
- Une vue **verrouillée** ne peut pas être modifiée par erreur.
- Les droits d'accès se règlent par base et par interface, pas par vue : ne cachez pas de données confidentielles derrière une vue masquée.
""", [
 match("q-at-22", "Associez la vue à son usage.", [("Kanban", "Suivre des statuts en glissant des cartes"), ("Calendrier", "Afficher des rendez-vous selon une date"), ("Formulaire", "Collecter des données qui créent des enregistrements"), ("Galerie", "Présenter des fiches visuelles (produits)")], "Chaque vue répond à un usage précis."),
 qcm("q-at-23", "Quel est l'intérêt d'une vue filtrée « À relancer » pour une automatisation ?", ["Elle est plus jolie", "Le scénario lit directement la vue et ne refait pas le filtre", "Elle supprime les anciennes lignes", "Elle remplace la formule"], 1, "La logique de sélection reste visible et modifiable par l'équipe dans Airtable."),
 tf("q-at-24", "Masquer un champ dans une vue suffit à protéger une donnée confidentielle.", False, "Un champ masqué reste accessible à qui a accès à la base : il faut régler les droits d'accès."),
]),
lesson("at2-l3", "Formulaires et interfaces", 9, """
## Formulaires
Une **vue Formulaire** transforme une table en formulaire public ou interne :
- choisir les champs à afficher ;
- les marquer **obligatoires** ;
- ajouter des **conditions d'affichage** (n'afficher « Motif du refus » que si le statut l'exige) ;
- prérenseigner des valeurs ;
- personnaliser le message de confirmation.

Chaque envoi **crée un enregistrement** : c'est un déclencheur parfait pour Make ou n8n.

## Interfaces
Avec **Interface Designer** on crée des écrans sur mesure : liste d'enregistrements, détail, graphiques, boutons. On y règle ce que chaque personne voit et peut modifier.

## Ce qu'il faut retenir
- Le formulaire est la **porte d'entrée contrôlée** : mieux vaut valider à la saisie que corriger après.
- Les interfaces donnent aux équipes un outil simple sans leur ouvrir toute la base.
- Les fonctions disponibles dépendent de l'offre Airtable : vérifiez-les avant de promettre une solution à un client.
""", [
 qcm("q-at-25", "Un champ doit absolument être rempli avant l'envoi du formulaire. Que faire ?", ["Le marquer comme obligatoire dans la vue Formulaire", "Le masquer", "Le renommer", "Créer une formule"], 0, "L'option « obligatoire » bloque l'envoi tant que le champ est vide."),
 qcm("q-at-26", "Que se passe-t-il à chaque envoi d'un formulaire Airtable ?", ["Un enregistrement est créé dans la table", "La base est supprimée", "Un fichier PDF est généré automatiquement", "Rien"], 0, "L'envoi crée un enregistrement, ce qui peut déclencher une automatisation."),
 qcm("q-at-27", "Quel outil sert à créer des écrans sur mesure pour l'équipe ?", ["Interface Designer", "Un module HTTP", "Le champ Formule", "Une vue Galerie"], 0, "Les interfaces donnent un accès contrôlé et lisible aux données."),
]),
]),
module("m-at3", "airtable", "Airtable : automatisations, API et connexion à Make / n8n", "Automatisations natives, jeton d'accès, requêtes API, et branchement fiable sur Make et n8n.", "🔗", "Avancé", [
lesson("at3-l1", "Les automatisations natives d'Airtable", 9, """
## Principe : déclencheur + actions
Une automatisation Airtable se compose d'un **déclencheur** et d'une ou plusieurs **actions** :

**Déclencheurs courants**
- Quand un enregistrement est créé ;
- Quand un enregistrement est mis à jour ;
- Quand un enregistrement **correspond à des conditions** (ex. Statut = À relancer) ;
- À une date/heure planifiée ;
- Quand un formulaire est envoyé ;
- Quand un webhook est reçu.

**Actions courantes**
- Envoyer un e-mail ou un message (selon les intégrations) ;
- Créer / mettre à jour un enregistrement ;
- Chercher des enregistrements ;
- Exécuter un script ;
- Appeler un service externe.

## Natif ou Make/n8n ?
- **Natif** : simple, tout reste dans Airtable, parfait pour des notifications ou des mises à jour internes.
- **Make / n8n** : dès qu'il faut **plusieurs outils externes**, des routeurs, de l'IA, des documents ou une gestion d'erreurs avancée.
- Les offres d'Airtable limitent le nombre d'exécutions d'automatisations : vérifiez les quotas actuels.

> 💡 Un bon réflexe : Airtable **garde l'état** (statuts, dates, drapeaux) ; Make/n8n **agissent** et mettent à jour l'état à la fin.
""", [
 order("q-at-28", "Remettez dans l'ordre la configuration d'une automatisation Airtable.", ["Choisir le déclencheur (ex. enregistrement correspondant à des conditions)", "Tester le déclencheur avec un enregistrement réel", "Ajouter l'action (ex. mettre à jour le statut)", "Tester l'action", "Activer l'automatisation"], "Même discipline que pour Make et n8n : tester chaque brique avant d'activer."),
 qcm("q-at-29", "Quand préférer Make ou n8n à une automatisation native d'Airtable ?", ["Pour envoyer une notification simple", "Pour enchaîner plusieurs outils externes avec routeurs, IA et gestion d'erreurs", "Jamais", "Pour changer la couleur d'un champ"], 1, "Le natif suffit pour du simple et interne ; l'externe pour l'orchestration."),
 tf("q-at-30", "Un bon schéma consiste à laisser Airtable garder l'état (statuts, dates) et à laisser Make/n8n agir puis mettre à jour cet état.", True, "Cela rend le process visible, rejouable et sans doublon."),
]),
lesson("at3-l2", "L'API d'Airtable : jeton, identifiants, requêtes", 10, """
## Ce qu'il faut pour appeler l'API
1. Un **jeton d'accès personnel (Personal Access Token)** créé dans votre compte, avec **des droits limités** : lecture/écriture des enregistrements, et seulement sur les bases concernées.
2. L'**identifiant de la base** (`appXXXXXXXX`).
3. Le **nom ou l'identifiant de la table** (`tblXXXXXXXX`).

> ⚠️ Les anciennes « clés API » ont été remplacées par les jetons d'accès : n'utilisez pas de vieux tutoriels qui s'y réfèrent.

## Les opérations
| Action | Verbe HTTP |
|---|---|
| Lire des enregistrements | GET |
| Créer des enregistrements | POST |
| Modifier (partiellement) | PATCH |
| Modifier (en remplaçant) | PUT |
| Supprimer | DELETE |

L'authentification se fait par l'en-tête `Authorization: Bearer VOTRE_JETON`. Dans Make ou n8n, le jeton va dans un **credential**, jamais dans l'URL.

## Limites à respecter
- L'API limite le **nombre de requêtes par seconde** (code **429** si dépassement) : espacez les appels, traitez par lots, ajoutez un Retry.
- Une lecture renvoie les enregistrements **par pages** : prévoyez la pagination.
- Utilisez des **filtres** (vue, formule de filtre) plutôt que de lire toute la table à chaque exécution.
- Vérifiez les limites actuelles dans la documentation officielle d'Airtable.
""", [
 qcm("q-at-31", "Quel élément d'authentification utiliser pour l'API d'Airtable aujourd'hui ?", ["Une clé API historique dans l'URL", "Un jeton d'accès personnel avec des droits limités, stocké dans un credential", "L'e-mail et le mot de passe du compte", "Aucun"], 1, "Les jetons limitent les droits et se révoquent facilement."),
 fill("q-at-32", "Pour créer un enregistrement on utilise la méthode {0} ; pour le modifier partiellement, {1} ; l'authentification passe par l'en-tête {2}.", [(["POST", "GET", "DELETE"], 0), (["PATCH", "GET", "POST"], 0), (["Authorization", "Content-Type", "Accept"], 0)], "POST crée, PATCH modifie en partie, Authorization porte le jeton."),
 qcm("q-at-33", "L'API répond 429. Que faire ?", ["Ignorer", "Espacer les appels, traiter par lots et réessayer plus tard", "Supprimer la base", "Changer de jeton"], 1, "429 = trop de requêtes : ralentir ou réessayer avec délai."),
 qcm("q-at-34", "Pour éviter de lire toute la table à chaque exécution, il vaut mieux…", ["Lire une vue filtrée ou utiliser une formule de filtre", "Lire sans filtre puis trier dans le scénario", "Dupliquer la table", "Augmenter la fréquence"], 0, "Moins de données lues = moins d'appels, moins d'erreurs, moins de coûts."),
 tf("q-at-35", "Un jeton d'accès doit avoir seulement les droits nécessaires sur les bases concernées.", True, "Principe du moindre privilège."),
]),
lesson("at3-l3", "Brancher Airtable sur Make et n8n sans doublons", 11, """
## Les opérations des connecteurs
- **Déclencheur** : *Watch Records* (Make) / *Airtable Trigger* (n8n), basé sur un champ de date de modification ou de création. Il traite les nouveautés depuis la dernière vérification.
- **Search / List Records** avec une **formule de filtre** ou une **vue**.
- **Create**, **Update**, **Upsert** (créer ou mettre à jour selon une clé), **Delete**.

## Éviter les doublons : l'idempotence
Un déclencheur peut partir deux fois (reprise après erreur, nouvel essai). Pour que le résultat reste le même :
1. **Chercher d'abord** l'enregistrement par une **clé unique** (e-mail, n° de facture) ;
2. **Créer seulement s'il n'existe pas**, sinon **mettre à jour** (upsert) ;
3. Marquer l'enregistrement **« Traité »** à la fin.

## Écrire un champ lié
Renseignez l'**identifiant de l'enregistrement** (`recXXXX`) obtenu par la recherche du client, pas son nom.

## Quotas
Chaque lecture/écriture est un appel API (et des opérations côté Make) : filtrez tôt, travaillez par lots, planifiez raisonnablement.

## Schéma type « nouvelle demande »
`Formulaire Airtable → Make/n8n : chercher le client (e-mail) → créer s'il est absent → créer la demande liée → notifier → mettre « Traité » = oui`
""", [
 qcm("q-at-36", "Un scénario crée parfois deux fiches pour le même prospect. Quelle correction ?", ["Supprimer le déclencheur", "Chercher par e-mail avant de créer (ou utiliser un upsert) puis marquer « Traité »", "Doubler les modules de création", "Ralentir le scénario"], 1, "La recherche préalable avec clé unique rend l'opération idempotente."),
 qcm("q-at-37", "Comment renseigner un champ « lien » depuis Make ou n8n ?", ["Avec le nom de l'enregistrement lié", "Avec l'identifiant (recXXXX) de l'enregistrement lié", "Avec une image", "On ne peut pas"], 1, "L'identifiant est stable et unique."),
 debug("q-at-38", "make", "Chaque fois que le formulaire de prospects est renvoyé, un second enregistrement identique apparaît dans Airtable. Corrigez.", ["Airtable › Watch Records (nouveaux prospects)", "Airtable › Create a Record (toujours)", "Gmail › Send an Email"], 1, ["Chercher le prospect par e-mail et ne créer que s'il n'existe pas", "Remplacer Gmail par Slack", "Ajouter un module Sleep", "Passer le scénario en ON"], 0, "Create crée à chaque passage. La recherche par clé (e-mail) + création conditionnelle (ou upsert) évite les doublons.", "Qui vérifie que le prospect existe déjà ?"),
 order("q-at-39", "Remettez dans l'ordre le schéma idempotent.", ["Déclencheur : nouvelle demande", "Chercher le client par e-mail", "Créer le client seulement s'il est absent", "Créer la demande liée au client", "Marquer la demande « Traitée »"], "Chercher, créer si besoin, lier, marquer."),
 tf("q-at-40", "Lire toute la table à chaque exécution est la meilleure façon de rester à jour.", False, "On filtre (vue, formule) pour limiter les appels API et la consommation d'opérations."),
]),
]),
]
