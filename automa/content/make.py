from .helpers import *

MODULES = [
module("m-k1", "make", "Make : prise en main", "Scénarios, modules, bundles, connexions, planification et opérations : créer et lancer un premier scénario.", "🟣", "Débutant", [
lesson("k1-l1", "L'éditeur Make : scénarios, modules, bundles", 8, """
## Le vocabulaire de Make
- **Scénario** : l'ensemble de l'automatisation.
- **Module** : une brique (un cercle) ; elle exécute une action d'une application.
- **Bundle** : un paquet de données (comme un item n8n). Un module peut produire **plusieurs bundles** ; les modules suivants s'exécutent **une fois par bundle**.
- **Opération** (désormais aussi appelée *crédit* sur les offres récentes) : l'unité de consommation. Chaque module exécuté pour chaque bundle consomme **au moins 1 opération**.
- **Connexion** : l'autorisation vers une application (OAuth ou clé API).
- **Historique** : l'onglet *History* conserve chaque exécution et ses données module par module.

## L'écran
- Le bouton **Run once** exécute le scénario une fois pour tester ; les **bulles** au-dessus des modules montrent le nombre de bundles et d'opérations.
- Clic droit sur un module → **Run this module only**, **Add error handler**, **Rename**…
- Interrupteur **ON/OFF** en bas à gauche + **Scheduling** (horloge) : définissent quand le scénario tourne.
- **Notes** sur le canvas pour documenter.

## Ordre d'exécution
Make exécute les modules **dans l'ordre de leur numéro** (la pastille 1, 2, 3…). Le numéro d'un module est aussi sa **référence de mapping** : `{{3.montant}}` = le champ « montant » du module 3.

## Où trouver quoi dans Make (captures réelles)
**Le tableau de bord** : ① *Scénarios* (vos automatisations), ② *Webhooks*, ③ *Magasins de données* (la mini base de Make), ④ le bouton *Créer un scénario*.

![Tableau de bord de Make : ① Scénarios, ② Webhooks, ③ Magasins de données, ④ Créer un scénario](/img/guides/make-tableau-de-bord-annotee.png)

**L'éditeur d'un scénario vide** : ① le grand **plus** ajoute le premier module, ② **Run once** teste une fois, ③ **Save** enregistre, ④ l'interrupteur **Inactif** indique que le scénario ne tourne pas encore tout seul.

![Éditeur de scénario Make : ① plus, ② Run once, ③ Save, ④ Inactif](/img/guides/make-editeur-vide-annotee.png)

**Le choix de l'application** quand on clique sur le plus : ① recherche, ② *Google Sheets*, ③ *Webhooks*, ④ *HTTP*, ⑤ *Contrôle du flux* (les briques de logique).

![Choix de l'application d'un module Make](/img/guides/make-choix-application-annotee.png)

> 💡 L'apparence de Make évolue : cette page a été capturée le 28 novembre 2026. Si un bouton a changé de place chez vous, cherchez son nom, il reste le même.
""", [
 qcm("q-k1-1", "Dans Make, comment s'appelle un paquet de données traité par les modules ?", ["Un item", "Un bundle", "Un workflow", "Un nœud"], 1, "Le terme n8n est « item »."),
 qcm("q-k1-2", "Un module produit 10 bundles. Combien de fois le module suivant s'exécute-t-il ?", ["1", "10", "0", "Ça dépend de l'heure"], 1, "Une fois par bundle : 10 exécutions (donc au moins 10 opérations)."),
 qcm("q-k1-3", "Que représente la pastille numérotée sur un module ?", ["Son prix", "Son numéro d'ordre et sa référence de mapping", "Le nombre d'erreurs", "Sa version"], 1, "{{3.champ}} désigne le champ du module n° 3."),
 tf("q-k1-4", "Pour tester un scénario sans l'activer, on utilise « Run once ».", True, "Il exécute le scénario une seule fois et affiche les données sur chaque module."),
]),
lesson("k1-l2", "Premier scénario : formulaire → Google Sheets → e-mail", 10, """
## Le cas
Un employé envoie une **demande de matériel** via Google Forms. Objectif : enregistrer la demande dans un tableau et confirmer par e-mail.

## Pas à pas
1. **+** → **Google Forms › Watch Responses** (ou *Typeform*). Créez la connexion, choisissez le formulaire. **Choose where to start** : *From now on* pour ne pas traiter l'ancien.
2. **Run once** pour récupérer une réponse de test (le module affiche un bundle).
3. Ajoutez **Google Sheets › Add a Row** : choisissez le classeur et l'onglet, cliquez dans chaque colonne et **choisissez la donnée** (pastilles du module 1).
4. Ajoutez **Gmail › Send an Email** : destinataire = pastille *E-mail*, objet « Demande reçue », contenu avec la pastille *Matériel*.
5. **Run once** : vérifiez chaque bulle (1 bundle / 1 opération par module).
6. Réglez le **Scheduling** (ex. toutes les 15 min), puis passez l'interrupteur sur **ON**.

## Réflexes
- Nommez les modules (clic droit › Rename).
- Utilisez **Save** régulièrement ; Make propose le **versionning** (Scenario history).
- Dupliquez avant de modifier un scénario actif : **Clone**.
""", [
 order("q-k1-5", "Remettez dans l'ordre.", ["Ajouter le déclencheur (Watch Responses)", "Exécuter une fois pour obtenir un bundle de test", "Ajouter « Add a Row » et mapper les colonnes", "Ajouter « Send an Email »", "Régler le scheduling et passer sur ON"], "Test d'abord, planification et activation à la fin."),
 qcm("q-k1-6", "Que signifie « Choose where to start : From now on » sur un déclencheur de type Watch ?", ["Traiter tout l'historique", "Ne traiter que les nouveaux éléments à partir de maintenant", "Désactiver le déclencheur", "Supprimer les anciens éléments"], 1, "Évite d'envoyer 500 e-mails sur d'anciennes lignes à la première exécution."),
 expr("q-k1-7", "make", "Dans le module 1 (formulaire), le champ s'appelle « email ». Écrivez la formule de mapping qui l'insère.", {"email": "sofia@exemple.fr", "materiel": "Écran"}, ["{{1.email}}"], "Dans Make, {{numéroModule.champ}} désigne un champ d'un module.", "Numéro du module, un point, le champ."),
]),
lesson("k1-l3", "Planification, opérations et crédits", 8, """
## Les modes de démarrage
- **Scheduling** (sondage) : *Every X minutes*, *Every day at…*, *Days of the week*, etc. Selon l'offre, l'intervalle minimum varie (15 min sur l'offre gratuite, 1 min sur les offres payantes).
- **Instantané** : un **webhook** ou un déclencheur *Instant* : le scénario part tout de suite à l'événement.
- **Immediately as data arrives** : réglage des triggers instantanés.

## Comprendre sa consommation
- Chaque module exécuté **par bundle** consomme au moins 1 opération.
- Un déclencheur de type *Watch* en sondage consomme 1 opération à chaque vérification **même s'il ne trouve rien** (d'où l'intérêt d'un déclencheur instantané/webhook quand c'est possible).
- Un scénario de 5 modules traitant 100 bundles ≈ **500 opérations** (+ le déclencheur).

## Réduire la consommation
1. Utiliser un **filtre le plus tôt possible** (après le déclencheur).
2. Préférer les déclencheurs **instantanés** aux sondages fréquents.
3. **Agréger** avant d'envoyer (1 e-mail récapitulatif au lieu de 100).
4. Espacer les planifications (toutes les heures plutôt que toutes les minutes si le délai n'est pas critique).
5. Surveiller **Organization › Usage** (quota restant).

> ⚠️ Quand le quota est dépassé, les scénarios sont **mis en pause** : surveillez-le.
""", [
 qcm("q-k1-8", "Un scénario de 4 modules (déclencheur compris) traite 50 bundles. Consommation approximative ?", ["4", "50", "environ 200", "environ 2 000"], 2, "4 modules × 50 bundles ≈ 200 opérations (le déclencheur compte pour 1 par vérification)."),
 qcm("q-k1-9", "Quelle astuce réduit le plus la consommation ?", ["Mettre un filtre dès le début pour éliminer les bundles inutiles", "Renommer les modules", "Ajouter des notes", "Passer en mode sombre"], 0, "Moins de bundles qui traversent = moins d'opérations."),
 tf("q-k1-10", "Un déclencheur en sondage consomme une opération à chaque vérification, même sans nouveauté.", True, "Un webhook / déclencheur instantané ne consomme que lorsqu'il y a des données."),
]),
]),
module("m-k2", "make", "Make : bundles, mapping et fonctions", "Cartographier les données avec {{ }}, les fonctions de texte/date/condition, les tableaux et les variables.", "🧮", "Intermédiaire", [
lesson("k2-l1", "Le mapping et les fonctions Make", 11, """
## Mapper
Dans un champ, cliquez : le panneau montre les **données disponibles** de chaque module. Cliquez une pastille = `{{2.email}}`. Vous pouvez **mélanger texte et pastilles** : `Bonjour {{1.prenom}} {{1.nom}},`.

## Les fonctions à connaître
(Arguments séparés par des **points-virgules** `;`)

| Besoin | Formule |
|---|---|
| Minuscules | `{{lower(1.email)}}` |
| Majuscules | `{{upper(1.nom)}}` |
| Enlever les espaces | `{{trim(1.nom)}}` |
| Valeur par défaut si vide | `{{ifempty(1.tel; "N/A")}}` |
| Condition | `{{if(1.montant > 1000; "Validation"; "Auto")}}` |
| Extrait de texte | `{{substring(1.texte; 0; 10)}}` |
| Remplacer | `{{replace(1.nom; "-"; " ")}}` |
| Aujourd'hui formaté | `{{formatDate(now; "DD/MM/YYYY")}}` |
| Date + 7 jours | `{{addDays(now; 7)}}` |
| Date + 30 jours formatée | `{{formatDate(addDays(now; 30); "YYYY-MM-DD")}}` |
| Nombre dans un texte | `{{parseNumber(1.montant)}}` |
| Longueur de liste | `{{length(1.lignes)}}` |
| Somme d'une liste | `{{sum(1.montants)}}` |
| Élément d'une liste | `{{get(1.lignes; 1)}}` |

## À retenir
- Les fonctions s'**imbriquent**.
- Les chaînes de caractères sont entre **guillemets doubles**.
- **Les dates** : motifs `DD` jour, `MM` mois, `YYYY` année, `HH` heure, `mm` minutes.
- Le panneau **Functions** (onglet de la fenêtre de mapping) liste tout avec des exemples.
""", [
 expr("q-k2-1", "make", "Écrivez la formule qui renvoie l'e-mail du module 1 en minuscules.", {"email": "Sofia.BENALI@Exemple.FR"}, ["{{lower(1.email)}}"], "lower() met en minuscules.", "Fonction « lower »."),
 expr("q-k2-2", "make", "Écrivez la formule qui renvoie « Validation » si le montant (module 1) dépasse 1000, sinon « Auto ».", {"montant": 1800}, ['{{if(1.montant > 1000; "Validation"; "Auto")}}'], "if(condition; siVrai; siFaux).", "Fonction « if »."),
 expr("q-k2-3", "make", "Le téléphone (module 1) peut être vide. Écrivez la formule qui renvoie « N/A » dans ce cas.", {"tel": ""}, ['{{ifempty(1.tel; "N/A")}}'], "ifempty(valeur; parDéfaut).", ""),
 expr("q-k2-4", "make", "Écrivez la formule qui renvoie la date du jour au format 31/03/2025 (jj/mm/aaaa).", {}, ['{{formatDate(now; "DD/MM/YYYY")}}'], "formatDate(date; motif). `now` est la date/heure actuelle.", "now"),
 expr("q-k2-5", "make", "Écrivez la formule qui renvoie la date d'aujourd'hui + 30 jours au format 2025-03-31.", {}, ['{{formatDate(addDays(now; 30); "YYYY-MM-DD")}}'], "On imbrique addDays dans formatDate.", ""),
 expr("q-k2-6", "make", "Le champ « nom » (module 2) contient des espaces en trop. Écrivez la formule qui les enlève.", {"nom": "  Karim Haddad  "}, ["{{trim(2.nom)}}"], "trim() retire les espaces au début et à la fin.", ""),
 qcm("q-k2-7", "Quel séparateur utilise-t-on entre les arguments des fonctions Make ?", ["La virgule", "Le point-virgule", "Le deux-points", "L'espace"], 1, "if(1.x > 5; \"oui\"; \"non\") : points-virgules."),
]),
lesson("k2-l2", "Tableaux, itérateurs et agrégateurs", 11, """
## Le problème des listes
Un module peut renvoyer **un seul bundle contenant un tableau** (ex. les 3 pièces jointes d'un e-mail, ou les 12 lignes d'une facture). Pour traiter **chaque élément séparément**, il faut le transformer en bundles.

## Iterator
Prend un tableau et produit **un bundle par élément**. Exemple : e-mail avec 3 pièces jointes → **Iterator** (sur `1.attachments[]`) → 3 bundles → *Upload a File* s'exécute 3 fois.

## Aggregators
L'inverse : plusieurs bundles → **un seul**.
- **Array aggregator** : fabrique un tableau.
- **Text aggregator** : fabrique un texte (ex. lignes d'un tableau HTML pour un e-mail récapitulatif).
- **Numeric aggregator** : somme, moyenne, min, max.

Règle : **un aggregator se règle sur son module « source »** (celui qui a lancé l'itération) pour savoir où groupe se termine.

## Schéma type « e-mail récapitulatif »
`Search Rows (50 lignes) → Text aggregator (une ligne de texte par bundle) → Send an Email (1 seul e-mail avec toutes les lignes)`

## Différence avec n8n
Dans n8n la plupart des nœuds traitent **chaque item automatiquement** ; dans Make, c'est aussi le cas pour les bundles, mais **les tableaux internes** nécessitent un **Iterator** (équivalent de Split Out).
""", [
 qcm("q-k2-8", "Un e-mail avec 3 pièces jointes doit déclencher 3 téléversements Drive. Quel module placer avant « Upload a File » ?", ["Aggregator", "Iterator", "Router", "Sleep"], 1, "L'Iterator transforme le tableau de pièces jointes en 3 bundles."),
 qcm("q-k2-9", "Vous voulez UN SEUL e-mail récapitulatif avec les 50 lignes. Que placer avant « Send an Email » ?", ["Iterator", "Text aggregator", "Filter", "Set variable"], 1, "Le Text aggregator rassemble les bundles en un seul texte."),
 match("q-k2-10", "Associez chaque module Make à son effet.", [("Iterator", "1 tableau → N bundles"), ("Array aggregator", "N bundles → 1 tableau"), ("Text aggregator", "N bundles → 1 texte"), ("Numeric aggregator", "N bundles → une somme/moyenne")], "Iterator éclate, les aggregators regroupent."),
 match("q-k2-11", "Associez l'équivalent n8n.", [("Iterator", "Split Out"), ("Array aggregator", "Aggregate"), ("Router", "Switch"), ("Filter", "IF / Filter")], "Mêmes concepts, vocabulaire différent."),
]),
lesson("k2-l3", "Variables, Set Multiple Variables et Data stores", 8, """
## Variables
- **Set variable** / **Set multiple variables** : calculer une valeur **une fois** et la réutiliser dans la suite du scénario (`{{var.nomComplet}}`).
- **Get variable** : relire une variable créée dans le même scénario (même exécution).
- Utile pour **standardiser** (comme Edit Fields dans n8n) : après le déclencheur, un Set multiple variables normalise `montant`, `fournisseur`, `date`.

## Data stores (mini base de données)
Une **table clé/valeur** interne à Make : *Add/replace a record*, *Search records*, *Get a record*, *Delete a record*.
Usages : se souvenir des factures **déjà traitées** (anti-doublon), compteurs, états d'approbation, mémoire entre deux exécutions.

> 💡 **Anti-doublon en 3 modules** : `Get a record (clé = n° de facture) → Filter (le record n'existe pas) → traitement → Add a record`.

## Quand utiliser Google Sheets plutôt que Data store ?
- Les humains doivent **voir/éditer** : Sheets.
- Mémoire purement technique : Data store.
""", [
 qcm("q-k2-12", "Comment éviter de traiter deux fois la même facture dans Make ?", ["Rien, c'est automatique", "Data store : vérifier si le n° existe, sinon traiter puis l'enregistrer", "Multiplier les modules", "Supprimer le déclencheur"], 1, "Un Data store garde la mémoire entre les exécutions."),
 qcm("q-k2-13", "Les variables « Set variable » restent-elles disponibles lors de la prochaine exécution ?", ["Oui, toujours", "Non, elles vivent le temps de l'exécution ; pour mémoriser entre deux exécutions, utilisez un Data store", "Oui mais seulement le lundi", "Oui si le scénario est ON"], 1, "Les variables sont locales à l'exécution."),
 tf("q-k2-14", "Si des collègues doivent consulter et corriger les données à la main, Google Sheets est souvent plus adapté qu'un Data store.", True, "Un tableur est lisible et éditable par tous."),
]),
]),
module("m-k3", "make", "Make : routeurs, filtres et logique", "Router, filtres, route de secours, scénarios multi-branches et réutilisation.", "🔱", "Intermédiaire", [
lesson("k3-l1", "Filtres et routeurs", 10, """
## Filter
Un **filtre** se place **sur le lien** entre deux modules (clic sur le lien). Il laisse passer seulement les bundles qui respectent la condition. Opérateurs : *égal à*, *contient*, *existe*, *supérieur à*, regex…

> ⚠️ Un filtre ne supprime rien : les bundles qui ne passent pas **s'arrêtent là** (pas d'erreur, pas de suite).

## Router
Un **Router** crée **plusieurs routes** (A, B, C…). Chaque route a son filtre et ses modules.
- Toutes les routes dont le filtre est vrai sont exécutées (un bundle peut passer par plusieurs routes).
- **Route de secours (Fallback)** : cochez *Fallback route* sur la dernière route : elle part **uniquement** si aucune autre n'est passée.
- L'**ordre des routes** (clic droit › *Order routes*) détermine l'ordre d'exécution.

## Exemple : tri des factures
- Route 1 — montant ≤ 1000 → enregistrement direct.
- Route 2 — montant > 1000 → demande d'approbation.
- **Fallback** — montant vide → alerte à la compta.

## Bonne pratique
Mettre **le filtre le plus tôt possible** (économise des opérations) et **toujours une route de secours** (aucune donnée ne disparaît silencieusement).
""", [
 qcm("q-k3-1", "Que fait la route « Fallback » d'un Router ?", ["Elle s'exécute à chaque fois", "Elle s'exécute seulement si aucune autre route n'a été prise", "Elle supprime les bundles", "Elle ralentit le scénario"], 1, "C'est le filet de sécurité pour les cas non prévus."),
 qcm("q-k3-2", "Où place-t-on un filtre dans Make ?", ["Dans le module lui-même", "Sur le lien entre deux modules", "Dans l'historique", "Dans Organization"], 1, "On clique sur le lien (la ligne) entre les deux modules."),
 tf("q-k3-3", "Un bundle peut traverser plusieurs routes d'un Router si leurs filtres sont tous vrais.", True, "C'est pourquoi on sépare bien les conditions (ou on ordonne les routes)."),
 debug("q-k3-4", "make", "Les factures dont le montant est vide ne génèrent aucune alerte ni enregistrement. Observez et corrigez.", ["Gmail › Watch Emails", "Router", "Route 1 : filtre « montant ≤ 1000 » → Add a Row", "Route 2 : filtre « montant > 1000 » → approbation", "(aucune route de secours)"], 4, ["Ajouter une route Fallback qui alerte la compta", "Passer le Router en Filter", "Doubler le nombre de routes", "Supprimer la route 1"], 0, "Un montant vide ne satisfait aucun des deux filtres : il disparaît. La route de secours avertit.", "Que devient un bundle sans montant ?"),
]),
lesson("k3-l2", "Chaînage, webhooks et scénarios enfants", 9, """
## Webhooks Make
- **Custom webhook** : crée une URL ; **Run once** → envoyez un premier appel pour que Make **détecte la structure** (*Determine data structure*).
- **Webhook response** : renvoie une réponse à l'appelant (statut + corps) ; indispensable pour une API interne.
- **Instantané** : le scénario part sans sondage.

## Appeler un autre scénario
- Un scénario peut en appeler un autre par **webhook** (ou, selon l'offre, par le module *Call a scenario* / sous-scénarios) pour factoriser (ex. « Notifier l'équipe »).

## Paramétrer par scénario
- **Scenario inputs / variables** et **Data stores partagés**.
- **Folders** et **Teams** pour organiser.

## Sécurité du webhook
- Activer **IP restriction** ou un **header secret** vérifié avec un filtre au début du scénario.
- Ne jamais exposer une URL de webhook publique sans contrôle.
""", [
 qcm("q-k3-5", "Comment Make découvre-t-il la structure des données d'un nouveau webhook ?", ["Automatiquement sans rien faire", "En lançant « Run once » puis en envoyant un premier appel d'exemple (Determine data structure)", "Par e-mail", "Il ne peut pas"], 1, "Le premier appel de test définit les champs disponibles pour le mapping."),
 qcm("q-k3-6", "L'appelant doit recevoir un résultat. Quel module ?", ["Webhooks › Webhook response", "Sleep", "Iterator", "Router"], 0, "Il renvoie le statut et le corps de la réponse."),
 tf("q-k3-7", "Une URL de webhook publique sans aucun contrôle est acceptable en production.", False, "Ajoutez un secret en en-tête vérifié par un filtre, ou une restriction d'IP."),
]),
]),
module("m-k4", "make", "Make : erreurs, webhooks et exécutions", "Gestionnaires d'erreur (Ignore, Resume, Rollback, Break), exécutions incomplètes, quotas et bonnes pratiques de production.", "🛡️", "Avancé", [
lesson("k4-l1", "Gérer les erreurs : Ignore, Resume, Commit, Rollback, Break", 12, """
## Les 5 gestionnaires d'erreur
Clic droit sur un module → **Add error handler** :

| Gestionnaire | Effet | Cas typique |
|---|---|---|
| **Ignore** | passe l'erreur sous silence pour ce bundle et continue | une erreur sans conséquence |
| **Resume** | remplace par une **valeur de substitution** et continue | un champ introuvable → valeur par défaut |
| **Commit** | valide ce qui a été fait et **arrête** proprement | fin de traitement sans erreur visible |
| **Rollback** | **annule** les modules transactionnels de l'exécution et arrête | pas de demi-traitement |
| **Break** | **met le bundle en attente** (« exécution incomplète ») et **réessaie automatiquement** plus tard | API momentanément indisponible, 429 |

## Break + Exécutions incomplètes
Activez **Allow storing of incomplete executions** (Scenario settings). Les bundles en échec sont **conservés** et réessayés selon **le nombre/intervalle de tentatives** réglé sur Break ; ensuite vous les voyez dans **Incomplete executions** pour les relancer à la main.

## Notifier
Combinez un gestionnaire (ex. **Break**) avec un module **Slack/Gmail** dans la route d'erreur pour **être prévenu** avec le nom du scénario et l'erreur (`{{error.message}}`).

## Types d'erreurs fréquents
- **ConnectionError / 401** : connexion expirée → reconnecter.
- **429 RateLimit** : trop d'appels → Break avec intervalle, ou module Sleep.
- **DataError** : champ vide/format → valider avant avec un filtre ou `ifempty`.
- **Scenario auto-désactivé** : après plusieurs erreurs consécutives, Make met le scénario en pause (réglable).
""", [
 qcm("q-k4-1", "Quel gestionnaire réessaie automatiquement le bundle plus tard ?", ["Ignore", "Resume", "Break", "Commit"], 2, "Break stocke l'exécution incomplète et retente."),
 qcm("q-k4-2", "Un champ introuvable doit être remplacé par « Inconnu » et le scénario doit continuer. Quel gestionnaire ?", ["Rollback", "Resume avec valeur de substitution", "Break", "Aucun"], 1, "Resume fournit une valeur et poursuit."),
 qcm("q-k4-3", "Quel gestionnaire annule les modules transactionnels de l'exécution ?", ["Ignore", "Resume", "Commit", "Rollback"], 3, "Rollback revient en arrière quand c'est possible (bases de données, etc.)."),
 match("q-k4-4", "Associez l'erreur à la bonne réaction.", [("429 Too Many Requests", "Break avec nouvelle tentative différée"), ("Connexion expirée (401)", "Reconnecter la connexion"), ("Champ vide inattendu", "Valider avec un filtre ou ifempty"), ("Erreur sans importance sur un bundle", "Ignore")], "Chaque erreur appelle une réponse adaptée."),
 qcm("q-k4-5", "Pour conserver et relancer les bundles qui ont échoué, il faut :", ["Rien", "Activer « Allow storing of incomplete executions » et utiliser Break", "Supprimer l'historique", "Passer en offre gratuite"], 1, "Les exécutions incomplètes apparaissent dans l'onglet dédié."),
 debug("q-k4-6", "make", "Le scénario s'arrête dès que l'API de facturation répond 429 et les factures concernées ne sont jamais retraitées. Corrigez.", ["Schedule (toutes les heures)", "Google Sheets › Search Rows", "HTTP › POST vers l'API de facturation", "(aucun gestionnaire d'erreur)"], 3, ["Ajouter un gestionnaire Break avec nouvelles tentatives et activer les exécutions incomplètes", "Passer la planification en toutes les minutes", "Ajouter un filtre", "Supprimer le module HTTP"], 0, "Break met les bundles en attente et les réessaie automatiquement quand l'API redevient disponible.", "Quel gestionnaire réessaie ?"),
]),
lesson("k4-l2", "Bonnes pratiques de production et gouvernance", 8, """
## Avant d'activer
- Test avec **de vraies données** (cas normal + 3 cas limites).
- **Filtres** et **routes de secours** en place.
- **Notification d'erreur** testée.
- Scénario **nommé** et **noté** (propriétaire, objectif).

## Organisation
- **Dossiers** par département ; convention de nom `[Finance] Archiver – Factures`.
- **Équipes** et rôles (qui peut modifier / seulement voir).
- **Connexions partagées** dédiées au compte de service.

## Suivi
- **Scenario history** : retrouver un état antérieur.
- **Organization › Usage** : quota d'opérations, alertes de consommation.
- **Blueprint** : exportez le scénario (*Export Blueprint*) comme sauvegarde / modèle.

## Données
- Ne stockez pas de données sensibles dans les **Data stores** sans nécessité.
- Réglez la **rétention des logs** (*Data is stored in history*) selon vos obligations RGPD.
""", [
 qcm("q-k4-7", "Quel export sert de sauvegarde ou de modèle pour un scénario Make ?", ["Blueprint (Export Blueprint)", "Un screenshot", "Un e-mail", "Un PDF"], 0, "Le blueprint JSON se réimporte dans un autre compte ou espace."),
 qcm("q-k4-8", "Avant d'activer un scénario en production, il faut :", ["Le tester avec des cas normaux et limites, avec notification d'erreur testée", "L'activer directement", "Supprimer les filtres", "Désactiver l'historique"], 0, "Testez aussi les exceptions."),
 tf("q-k4-9", "Les connexions devraient plutôt appartenir à un compte de service qu'à une personne qui peut quitter l'entreprise.", True, "Sinon tout casse à son départ."),
]),
]),
]
