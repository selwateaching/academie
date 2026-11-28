from .helpers import *

MODULES = [
module("m-f1", "fond", "Les briques de l'automatisation", "Déclencheur, action, données, API, webhook, JSON, authentification : le vocabulaire commun à n8n et à Make.", "🧱", "Débutant", [
lesson("f1-l1", "Déclencheur, actions et données", 8, """
## L'idée en une phrase
Une automatisation = **un déclencheur** (quelque chose se passe) + **des actions** (on fait quelque chose) + **des données** qui circulent de l'un à l'autre.

> 💡 Exemple : *un e-mail avec facture arrive* (déclencheur) → *on la range dans le Drive* (action 1) → *on ajoute une ligne dans le tableau de suivi* (action 2) → *on prévient la compta sur Slack* (action 3).

## Les 3 familles de déclencheurs
- **Planifié** : toutes les heures, chaque lundi à 8 h… (Schedule)
- **Instantané (webhook)** : un autre outil appelle une URL → le scénario part tout de suite.
- **Sondage (polling)** : l'outil vérifie à intervalles réguliers s'il y a du nouveau (ex. nouveaux e-mails). Il y a donc un délai.

## Les 3 familles de briques
| Famille | Rôle | Exemples |
|---|---|---|
| Application | parler à un outil | Gmail, Sheets, Slack, Notion |
| Logique | décider, répéter, regrouper | IF / Filter, Switch / Router, boucle, agrégateur |
| Outils | transformer les données | dates, texte, JSON, calculs |

## Les données
Chaque brique **reçoit** des données de la précédente et **produit** les siennes. Dans n8n on parle d'*items* ; dans Make de *bundles*. C'est la même idée : un petit paquet d'informations (une facture, un candidat, une demande de congé).

> ⚠️ Règle d'or : **on automatise un process qu'on sait faire à la main**. Si vous ne pouvez pas décrire les étapes sur papier, l'outil ne le fera pas à votre place.
""", [
 qcm("q-f1-1", "Quel est le rôle d'un déclencheur (trigger) ?", ["Envoyer un e-mail de confirmation", "Démarrer le scénario quand un événement se produit", "Stocker les données", "Corriger les erreurs"], 1, "Le déclencheur est le point de départ : sans lui, rien ne démarre.", "Pensez au « quand… » de l'automatisation."),
 qcm("q-f1-2", "Un e-mail arrive et le scénario part 5 minutes plus tard. Quel type de déclencheur est probable ?", ["Webhook instantané", "Sondage (polling)", "Aucun déclencheur", "Une boucle infinie"], 1, "Le polling vérifie à intervalle régulier ; l'e-mail est donc traité au prochain passage.", "Y a-t-il un délai ?"),
 match("q-f1-3", "Associez chaque brique à sa famille.", [("Gmail › Send", "Application"), ("IF / Filter", "Logique"), ("Formater une date", "Outils"), ("Webhook", "Déclencheur")], "Application = parler à un outil ; Logique = décider/répéter ; Outils = transformer ; Déclencheur = démarrer."),
 tf("q-f1-4", "On peut automatiser un process que personne n'a jamais décrit précisément.", False, "Il faut d'abord savoir décrire les étapes, les cas particuliers et les erreurs. C'est l'objet du module suivant."),
 order("q-f1-5", "Remettez dans l'ordre le scénario « facture reçue ».", ["E-mail avec facture reçu (déclencheur)", "Pièce jointe enregistrée dans le Drive", "Ligne ajoutée au tableau de suivi", "Notification envoyée à la compta"], "Le déclencheur est toujours en premier ; les actions suivent la logique du process."),
]),
lesson("f1-l2", "API, webhook et JSON en 10 minutes", 10, """
## API : le « serveur » d'un outil
Une **API** est la porte d'entrée par laquelle un outil accepte des demandes automatiques. Les connecteurs (Gmail, Slack…) utilisent l'API à votre place. Quand il n'y a pas de connecteur, on appelle l'API soi-même avec le module **HTTP**.

## Les verbes à connaître
- **GET** : lire (ne modifie rien)
- **POST** : créer / envoyer des données
- **PUT / PATCH** : modifier
- **DELETE** : supprimer

Les réponses portent un **code** : `200` OK, `201` créé, `400` requête mal formée, `401` non authentifié, `403` interdit, `404` introuvable, `429` trop de requêtes, `500` erreur chez eux.

## Webhook
Un webhook est une **URL que vous donnez à un autre outil**. Quand quelque chose arrive chez lui, il appelle cette URL en POST avec les données. Résultat : démarrage instantané, sans sondage.

## JSON : le format des données
```json
{
  "facture": "F-2025-014",
  "fournisseur": { "nom": "Bureau Plus", "pays": "FR" },
  "montant": 1280.5,
  "lignes": [ { "ref": "A1", "qte": 2 }, { "ref": "B7", "qte": 10 } ]
}
```
- `{ }` = un objet (des paires clé/valeur), `[ ]` = une liste.
- Pour atteindre le pays : `fournisseur.pays`. Pour la 1re ligne : `lignes[0].ref`.

> 💡 Un JSON n'est jamais « cassé » par magie : une erreur vient presque toujours d'une virgule en trop, d'un guillemet manquant ou d'un champ vide.
""", [
 qcm("q-f1-6", "Quel verbe HTTP sert à LIRE une information sans la modifier ?", ["GET", "POST", "DELETE", "PATCH"], 0, "GET lit ; POST crée ; PATCH/PUT modifient ; DELETE supprime."),
 qcm("q-f1-7", "Un appel d'API renvoie 401. Que faut-il vérifier en premier ?", ["Le montant envoyé", "L'authentification (clé, jeton, connexion expirée)", "La météo", "Le nom du scénario"], 1, "401 = non authentifié : clé absente, expirée ou mauvaise. 403 = authentifié mais sans droit.", "401 ≠ 404."),
 qcm("q-f1-8", "Dans le JSON de l'exemple, quel chemin donne le nom du fournisseur ?", ["fournisseur.nom", "nom.fournisseur", "lignes[0].nom", "facture.nom"], 0, "On descend d'objet en objet avec des points : fournisseur → nom."),
 qcm("q-f1-9", "Quel code HTTP signifie « trop de requêtes, ralentissez » ?", ["200", "404", "429", "500"], 2, "429 = Too Many Requests : il faut espacer les appels (Wait, batch, retry avec délai)."),
 tf("q-f1-10", "Un webhook démarre un scénario instantanément, sans que l'outil ait à sonder régulièrement.", True, "C'est son principal avantage face au polling."),
 fill("q-f1-11", "Pour {0} des données on utilise {1} ; pour en {2} on utilise POST.", [(["supprimer", "lire", "chiffrer"], 1), (["GET", "DELETE", "PUT"], 0), (["envoyer", "lire", "ignorer"], 0)], "GET lit, POST envoie/crée."),
]),
lesson("f1-l3", "Authentification : clés API, OAuth, credentials", 8, """
## Pourquoi c'est le premier blocage des débutants
Pour agir **à votre place**, l'automatisation doit prouver qu'elle y est autorisée.

## Les 3 méthodes courantes
1. **OAuth2** (« Se connecter avec Google ») : vous autorisez l'outil via une fenêtre officielle ; un jeton est stocké et renouvelé. À préférer.
2. **Clé API / jeton (Bearer)** : une longue chaîne secrète copiée depuis l'outil. À stocker comme **credential**, jamais dans une URL ni dans un message.
3. **Identifiant + mot de passe (Basic)** : ancien mais encore fréquent.

## Bonnes pratiques
- Créer un **compte de service** dédié (ex. `automatisation@entreprise.fr`) plutôt que d'utiliser le compte d'une personne : si elle part, rien ne casse.
- Donner le **minimum de droits** (lecture seule si on ne fait que lire).
- Une clé a fuité ? **La révoquer et en générer une nouvelle** immédiatement.
- Les credentials se créent **une fois** dans le gestionnaire de l'outil et se réutilisent partout.

> ⚠️ Dans Google, une application OAuth en mode « test » voit ses jetons expirer au bout de 7 jours : c'est une cause fréquente de « ça marchait la semaine dernière ».

## Pas à pas : obtenir une clé et la ranger en sécurité
1. **Sur le site du service** (ici OpenAI, mais c'est pareil chez Airtable, Google…) : connectez-vous et ouvrez la page **Clés API** (en anglais **API keys**, parfois **Developers** ou **Tokens**).

![Page « Clés API » d'OpenAI : ① créer, ② clé masquée, ③ dernière utilisation, ④ corbeille (révoquer)](/img/guides/openai-cles-api-annotee.png)

2. Cliquez sur **Créer une nouvelle clé secrète** (①). Dans la fenêtre qui s'ouvre : choisissez à qui appartient la clé (**vous**, ou un **compte de service** si c'est pour un usage durable), donnez-lui un **nom** reconnaissable, fixez si possible une **date d'expiration**, et limitez les **autorisations** (par exemple **Lecture seule** si elle ne sert qu'à lire).

![Fenêtre « Créer une nouvelle clé secrète » : ① propriétaire, ② nom, ③ expiration, ④ autorisations, ⑤ créer](/img/guides/openai-creer-cle-annotee.png)

Le texte de la fenêtre le dit : une clé liée à **votre** utilisateur est **désactivée si vous quittez l'organisation ou le projet**. D'où l'intérêt d'un **compte de service** pour une automatisation qui doit durer.
3. **Copiez la clé tout de suite** : elle ne s'affiche qu'une seule fois (②, ensuite seuls les derniers caractères restent visibles).
4. **Dans votre outil**, collez-la dans un **credential** (n8n), une **connexion** (Make) ou une **variable d'environnement** (hébergeur comme Render). Jamais dans un e-mail, un message, une adresse web ou une capture d'écran.
5. **Masquez la valeur** (icône en forme d'œil) et vérifiez que personne d'autre n'a accès à cet écran.
6. **Si elle fuit** : retournez sur la page des clés et cliquez sur la **corbeille** (④) pour la **révoquer**, créez-en une nouvelle et remplacez-la partout. Repérez les clés inutiles avec la colonne **Dernière utilisation** (③).

![Exemple réel : les variables d'environnement de Render, repères 1 à 4](/img/guides/render-variables-annotee.png)

> 💡 Sur cette capture réelle de Render : ① le nom de la variable ; ② la valeur, c'est ici qu'on colle la clé ; ③ l'œil qui masque la valeur ; ④ le bouton qui ajoute une variable. Make et n8n présentent leurs « credentials » un peu différemment, mais le principe est le même : un nom, une valeur secrète, un bouton Enregistrer.
""", [
 qcm("q-f1-12", "Où doit-on stocker une clé API dans n8n ou Make ?", ["En dur dans l'URL du module HTTP", "Dans un credential / une connexion enregistrée", "Dans le nom du scénario", "Dans un e-mail envoyé à l'équipe"], 1, "Les credentials sont chiffrés et réutilisables ; une clé dans une URL finit dans les logs.", "Pensez « coffre-fort »."),
 qcm("q-f1-13", "Pourquoi créer un compte de service dédié plutôt que d'utiliser le compte d'une personne ?", ["C'est plus joli", "Les automatisations survivent au départ ou au changement de mot de passe de la personne", "Ça double la vitesse", "C'est obligatoire légalement"], 1, "Un scénario branché sur le compte d'un employé casse le jour où il quitte l'entreprise."),
 tf("q-f1-14", "Une clé API qui a fuité doit être révoquée et remplacée.", True, "Toute clé exposée est considérée comme compromise."),
 qcm("q-f1-15", "Le principe du « moindre privilège » consiste à…", ["Donner tous les droits pour éviter les erreurs", "Ne donner que les droits strictement nécessaires", "Partager le mot de passe admin", "Désactiver l'authentification"], 1, "Si le scénario ne fait que lire un tableau, une connexion en lecture seule suffit."),
]),
]),
module("m-f2", "fond", "Repérer et chiffrer les bonnes automatisations", "Quelles tâches automatiser en premier, comment cartographier un process et calculer le retour sur investissement.", "🧭", "Débutant", [
lesson("f2-l1", "Quelles tâches automatiser en premier ?", 7, """
## La grille « Fréquence × Durée × Règles »
Une tâche est une **excellente candidate** quand elle est :
- **Fréquente** (plusieurs fois par semaine) ;
- **Répétitive et basée sur des règles claires** (« si le montant > 1000 alors… ») ;
- **Numérique** (les données sont déjà dans un outil, pas sur papier) ;
- **Source d'erreurs ou de retards** (oublis, copier-coller).

## À éviter au début
- Les tâches **rares** (une fois par an) : le gain ne rembourse pas le temps de création.
- Les tâches qui demandent du **jugement humain fin** (négociation, cas sensibles) : on prépare, on ne décide pas.
- Les process **encore flous ou qui changent chaque mois** : stabilisez d'abord.

## Méthode
1. Lister 10 tâches administratives de l'équipe.
2. Noter pour chacune : fréquence, minutes par occurrence, nombre de personnes concernées, risque d'erreur (1–5).
3. Calculer **minutes gagnées par mois**, trier, commencer par le haut **et le plus simple**.

> 💡 Premier projet idéal : court (3–6 étapes), visible (l'équipe voit le gain), à faible risque (pas d'impact légal si ça rate).
""", [
 qcm("q-f2-1", "Quelle tâche est la meilleure candidate à une première automatisation ?", ["Négocier un contrat annuel", "Saisir chaque jour 40 factures reçues par e-mail dans un tableau", "Rédiger la stratégie de l'entreprise", "Une démarche réalisée une fois par an"], 1, "Fréquente, répétitive, numérique, règles claires."),
 qcm("q-f2-2", "Pourquoi éviter d'automatiser un process qui change tous les mois ?", ["L'outil interdit les changements", "Le coût de maintenance dépasse le gain tant que le process n'est pas stable", "Les scénarios ne sont pas modifiables", "Ce n'est pas un problème"], 1, "Stabiliser d'abord, automatiser ensuite."),
 tf("q-f2-3", "Un bon premier projet est court, visible et à faible risque.", True, "Il crée de la confiance et un gain rapide."),
 qcm("q-f2-4", "Quels critères rendent une tâche automatisable ? (plusieurs réponses)", ["Règles claires", "Données déjà numériques", "Décision subjective au cas par cas", "Forte fréquence"], [0, 1, 3], "Une décision subjective au cas par cas demande un humain (on peut préparer l'information, pas décider).", multi=True),
]),
lesson("f2-l2", "Cartographier un process avant d'ouvrir l'outil", 8, """
## Pourquoi cartographier
80 % des échecs viennent d'un process mal compris, pas d'un outil mal maîtrisé. **Dessinez d'abord sur papier**, ensuite construisez.

## Le gabarit en 6 questions
1. **Quel événement démarre le process ?** (e-mail, formulaire, date…)
2. **Quelles données entrent ?** (champs, pièces jointes)
3. **Quelles décisions sont prises ?** (règles : seuils, statuts…)
4. **Quelles actions en sortie ?** (écrire, envoyer, créer)
5. **Qui doit valider quoi ?** (approbation humaine)
6. **Que se passe-t-il quand ça échoue ?** (doublon, champ manquant, API en panne)

## Le « chemin heureux » et les exceptions
Le **chemin heureux** = tout se passe bien. Les **exceptions** (pièce jointe absente, montant vide, doublon) représentent souvent la moitié du travail : prévoyez pour chacune **une route** (ignorer, demander correction, alerter).

## Livrable minimal
Un schéma de 5–10 boîtes : *déclencheur → données → règle → action → exception*. Si le schéma tient sur une page, le scénario tiendra dans un écran.
""", [
 order("q-f2-5", "Remettez dans l'ordre la démarche recommandée.", ["Décrire l'événement de départ", "Lister les données et les règles de décision", "Prévoir les exceptions et les validations humaines", "Construire le scénario dans l'outil", "Tester avec de vrais cas, puis activer"], "On cartographie avant de construire, et on teste avant d'activer."),
 qcm("q-f2-6", "Que représente le « chemin heureux » ?", ["Le scénario le plus rapide", "Le déroulement sans aucun problème", "Le scénario gratuit", "Le dernier module du scénario"], 1, "Tout se passe bien : données complètes, aucun doublon, API disponible. Les exceptions sont à part."),
 qcm("q-f2-7", "Une facture arrive sans pièce jointe. Que faut-il avoir prévu ?", ["Rien, ça n'arrive jamais", "Une route d'exception (alerte ou demande de renvoi)", "Supprimer le scénario", "Désactiver le déclencheur"], 1, "Chaque exception probable a sa route : sinon le scénario s'arrête en erreur."),
]),
lesson("f2-l3", "Calculer le ROI et choisir n8n ou Make", 9, """
## Le calcul qui convainc une direction
> **Gain mensuel** = occurrences par mois × minutes économisées × coût horaire chargé ÷ 60
> **Retour (mois)** = coût de mise en place ÷ gain mensuel

Exemple : 200 factures/mois × 6 min × 35 €/h ÷ 60 = **700 € par mois**. Création 1 jour (≈ 280 €) + abonnement ≈ 20 €/mois → rentabilisé en **moins de 2 semaines**.

Ajoutez les gains **non chiffrés** : moins d'erreurs, délais de traitement réduits, équipe soulagée.

## n8n ou Make ?
| Critère | n8n | Make |
|---|---|---|
| Facturation | à l'exécution du workflow entier (cloud) ; gratuit en auto-hébergement | à l'opération/crédit : chaque module exécuté consomme |
| Prise en main | un peu plus technique (JSON, expressions) | très visuelle, très accessible |
| Données sensibles / RGPD | auto-hébergement possible (maîtrise totale) | cloud (hébergement UE disponible) |
| Code | nœud Code JS/Python natif | fonctions intégrées, pas de code libre selon l'offre |
| Volumes élevés | économique (1 exécution = 1 workflow) | peut coûter cher (beaucoup d'opérations) |
| Bibliothèque d'apps | très large + HTTP | très large + HTTP |

## Règle simple
- **Équipe non technique, démarrage rapide, process classiques → Make.**
- **Gros volumes, données sensibles à héberger soi-même, besoin de code → n8n.**
- Beaucoup d'entreprises utilisent **les deux** : ce parcours vous apprend à passer de l'un à l'autre.
""", [
 qcm("q-f2-8", "150 demandes/mois × 8 min économisées × 30 €/h. Quel gain mensuel ?", ["120 €", "200 €", "600 €", "1 200 €"], 2, "150 × 8 = 1 200 min = 20 h ; 20 h × 30 € = 600 €.", "Convertissez d'abord en heures."),
 qcm("q-f2-9", "Un projet coûte 900 € à mettre en place et fait gagner 300 € par mois. Retour sur investissement ?", ["1 mois", "3 mois", "6 mois", "12 mois"], 1, "900 ÷ 300 = 3 mois."),
 qcm("q-f2-10", "Données RH très sensibles à héberger sur son propre serveur : quelle option est la plus naturelle ?", ["n8n auto-hébergé", "Aucune automatisation possible", "Envoyer les données par e-mail", "Make sans réglage"], 0, "n8n peut être auto-hébergé (licence adaptée à l'usage) ; la maîtrise des données est totale."),
 match("q-f2-11", "Associez le mode de facturation à l'outil.", [("Un workflow entier = une exécution", "n8n (cloud)"), ("Chaque module exécuté consomme", "Make")], "Sur Make, une boucle de 100 éléments consomme beaucoup plus d'opérations."),
]),
]),
]
