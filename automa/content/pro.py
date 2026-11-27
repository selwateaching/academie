from .helpers import *

MODULES = [
module("m-p1", "pro", "Concevoir pour un client", "Rendez-vous de découverte, cahier des charges, périmètre et chiffrage : transformer un besoin flou en projet clair.", "🤝", "Avancé", [
lesson("p1-l1", "Le rendez-vous de découverte et le cahier des charges", 10, """
## Avant tout outil : comprendre le métier
Un client ne dit jamais « je veux un scénario avec un routeur ». Il dit : « je perds des heures à ressaisir mes factures ». Votre travail : transformer ce problème en **cahier des charges**.

## Les 8 questions du rendez-vous de découverte
1. **Quel est le process aujourd'hui ?** Faites-le dérouler **étape par étape**, avec lui.
2. **Qui fait quoi ?** (personnes, outils)
3. **Combien de fois par semaine/mois ?** (volume)
4. **Combien de temps cela prend ?** (pour le ROI)
5. **Qu'est-ce qui se passe quand ça rate ?** (exceptions, erreurs)
6. **Quelles données sont manipulées ?** (personnelles ? sensibles ?)
7. **Quels outils sont déjà payés et accessibles ?** (API disponible ?)
8. **À quoi reconnaîtra-t-on que c'est réussi ?** (critères mesurables)

## Le cahier des charges (une à deux pages)
- **Objectif** et indicateur de réussite (ex. « factures traitées en moins de 5 minutes »).
- **Périmètre** : ce qui est **inclus** et surtout **exclu**.
- **Process cible** : schéma déclencheur → données → règles → actions → exceptions.
- **Données et droits d'accès** nécessaires.
- **Validations humaines** prévues.
- **Plan de tests** et critères d'acceptation.
- **Maintenance** après livraison.

> ⚠️ Un périmètre flou est la première cause de projets qui dérapent. **Écrivez ce qui est exclu.**
""", [
 order("q-pr-1", "Remettez dans l'ordre la démarche avec un client.", ["Faire dérouler le process actuel étape par étape", "Mesurer volume, temps passé et erreurs", "Identifier exceptions, données sensibles et validations humaines", "Rédiger le cahier des charges avec périmètre et exclusions", "Faire valider le cahier des charges avant de construire"], "Comprendre, mesurer, cadrer, écrire, faire valider, puis construire."),
 qcm("q-pr-2", "Que doit absolument contenir un cahier des charges d'automatisation ?", ["Seulement le nom des outils", "Objectif mesurable, périmètre inclus/exclu, process cible, exceptions, tests, maintenance", "Une facture", "Un logo"], 1, "Sans périmètre ni critères de réussite, le projet dérape."),
 qcm("q-pr-3", "Pourquoi faut-il préciser ce qui est EXCLU du périmètre ?", ["Pour réduire le prix", "Pour éviter que le client suppose que « tout est inclus » et que le projet s'étende sans fin", "Pour compliquer le contrat", "Ce n'est pas utile"], 1, "Les exclusions protègent le client et vous."),
 qcm("q-pr-4", "Le client dit : « je veux automatiser mes e-mails ». Quelle est la meilleure première question ?", ["Quel logiciel utilisez-vous ?", "Pouvez-vous me montrer, étape par étape, ce que vous faites aujourd'hui avec un e-mail typique ?", "Quel est votre budget ?", "Voulez-vous de l'IA ?"], 1, "On comprend le process réel avant de choisir l'outil ou la technique."),
]),
lesson("p1-l2", "Chiffrer et proposer : forfait, maintenance, valeur", 10, """
## Trois façons de facturer
| Modèle | Principe | Convient quand |
|---|---|---|
| **Forfait** | prix fixe pour un périmètre défini | besoin clair et borné |
| **Régie (temps passé)** | taux horaire × heures | besoin évolutif ou exploratoire |
| **Abonnement de maintenance** | forfait mensuel : surveillance, corrections, petites évolutions | après la livraison |

## Estimer le temps
Découpez en tâches : **découverte et cahier des charges**, **construction**, **tests et recette**, **documentation**, **formation du client**, **marge pour imprévus** (souvent 15 à 25 %). Additionnez, puis multipliez par votre taux.

Exemple : 3 h + 10 h + 4 h + 2 h + 1 h = 20 h ; + 20 % d'imprévus = 24 h ; × 60 €/h = **1 440 €** (chiffres d'exemple).

## Raisonner en valeur, pas seulement en heures
Si le projet fait gagner 700 € par mois au client, un prix de 1 440 € est rentabilisé en environ 2 mois : c'est l'**argument de la proposition**. Utilisez le calculateur de gain de la plateforme.

## Ce que doit contenir une proposition
Périmètre, livrables, délai, prix, **ce que vous attendez du client** (accès, données, disponibilité), conditions de paiement, maintenance proposée.

> 💡 Les tarifs ci-dessus sont des exemples de calcul, pas des prix du marché : fixez les vôtres selon votre expérience, votre région et votre clientèle.
""", [
 qcm("q-pr-5", "24 heures de travail à 60 €/h, quel montant avant TVA ?", ["1 000 €", "1 440 €", "2 400 €", "14 400 €"], 1, "24 × 60 = 1 440 €."),
 qcm("q-pr-6", "Un projet coûte 1 440 € et fait gagner 700 € par mois au client. En combien de temps est-il rentabilisé ?", ["Environ 2 mois", "Environ 1 semaine", "Environ 1 an", "Jamais"], 0, "1 440 ÷ 700 ≈ 2,06 mois."),
 match("q-pr-7", "Associez le modèle de facturation à la situation.", [("Forfait", "Besoin clair et borné"), ("Régie", "Besoin exploratoire ou évolutif"), ("Abonnement de maintenance", "Suivi après la livraison")], "Chaque modèle répond à un type de besoin."),
 qcm("q-pr-8", "Pourquoi ajouter une marge pour imprévus dans l'estimation ?", ["Pour tromper le client", "Parce que les accès, données et exceptions réelles prennent presque toujours plus de temps que prévu", "Parce que c'est obligatoire", "Pour compenser les erreurs de calcul du client"], 1, "Les imprévus sont la norme : mieux vaut les prévoir que les subir."),
]),
]),
module("m-p2", "pro", "Livrer, documenter, maintenir et sécuriser", "Tests de recette, documentation, déploiement, maintenance, contrat, RGPD et responsabilités.", "🛠️", "Avancé", [
lesson("p2-l1", "Tester, recetter et documenter", 10, """
## Tester comme un professionnel
- **Cas nominal** : tout va bien.
- **Cas limites** : champ vide, montant énorme, caractères spéciaux, pièce jointe manquante, doublon.
- **Cas d'erreur** : outil externe en panne, jeton expiré, quota dépassé.
- **Test de non-régression** : après une modification, on rejoue les cas précédents.

## La recette client
Le client **valide par écrit** que le scénario répond aux critères d'acceptation du cahier des charges, sur **ses vraies données** (ou un jeu représentatif). Cela évite les litiges.

## La documentation minimale
1. **Schéma** du process (déclencheur → actions).
2. **Liste des outils, comptes et droits** utilisés (sans écrire les mots de passe).
3. **Description de chaque scénario** : à quoi il sert, quand il démarre.
4. **Gestion des erreurs** : qui est prévenu, comment relancer.
5. **Procédure de reprise** : comment réactiver, où est la sauvegarde.
6. **Contact** de support et propriétaire.

> 💡 Les Sticky Notes (n8n) et les notes (Make) permettent de documenter **dans l'outil**, au plus près des briques.
""", [
 order("q-pr-9", "Remettez dans l'ordre la livraison d'une automatisation.", ["Tester le cas nominal", "Tester les cas limites et les erreurs", "Faire la recette avec le client", "Rédiger la documentation", "Activer en production et surveiller les premiers jours"], "Tests, recette, documentation, puis production surveillée."),
 qcm("q-pr-10", "Un montant négatif, un champ vide et une pièce jointe absente sont des exemples de…", ["Cas limites", "Cas nominaux", "Publicités", "Sauvegardes"], 0, "Les cas limites révèlent la plupart des défauts."),
 qcm("q-pr-11", "Que doit contenir la documentation à propos des accès ?", ["Les mots de passe en clair", "La liste des outils, comptes et droits utilisés, sans les mots de passe", "Rien", "Les mots de passe de l'équipe du client"], 1, "On documente quels accès existent, jamais les secrets eux-mêmes."),
 tf("q-pr-12", "La recette signée par le client protège les deux parties en cas de désaccord sur ce qui était attendu.", True, "Elle prouve que les critères d'acceptation ont été vérifiés."),
]),
lesson("p2-l2", "Déployer, surveiller et maintenir", 9, """
## Déployer proprement
- Travailler sur une **copie de test**, puis passer en production.
- Utiliser des **comptes de service** appartenant **au client**, pas à vous.
- **Activer** seulement après la recette.
- **Surveiller** les premiers jours (exécutions, erreurs, quotas).

## Surveiller
- **Alertes d'erreur** vers une adresse que le client ou vous lisez réellement.
- **Quotas** : opérations Make, exécutions n8n, appels API, coût de l'IA.
- **Revue mensuelle** : taux d'erreur, volume, gains.

## Maintenir
Les outils évoluent : un connecteur change, un jeton expire, un process se modifie. Prévoir une **maintenance** (abonnement) qui comprend : surveillance, corrections, mises à jour, petites évolutions, rapport mensuel.

## Sauvegarder
- Exporter les **workflows (JSON n8n)** et **blueprints (Make)** dans un dossier partagé versionné.
- Sauvegarder la **base Airtable** (copies, exports) selon la politique du client.
- **Tester la restauration** au moins une fois.

> ⚠️ Si tout dépend d'un compte personnel à vous, le client est bloqué le jour où vous arrêtez. **Les comptes appartiennent au client.**
""", [
 qcm("q-pr-13", "À qui doivent appartenir les comptes et connexions d'une automatisation livrée ?", ["À vous, le prestataire", "Au client", "À un compte personnel d'un collaborateur", "Peu importe"], 1, "Le client reste propriétaire de ses outils et de ses données."),
 qcm("q-pr-14", "Que comprend un abonnement de maintenance sérieux ?", ["Rien, on réagit au cas par cas", "Surveillance, corrections, mises à jour, petites évolutions et rapport mensuel", "Uniquement la facture", "La reconstruction complète tous les mois"], 1, "Le suivi régulier évite les pannes silencieuses."),
 tf("q-pr-15", "Une sauvegarde dont la restauration n'a jamais été testée est une sauvegarde fiable.", False, "Seule une restauration testée prouve que la sauvegarde fonctionne."),
 qcm("q-pr-16", "Que surveiller régulièrement après la mise en production ? (plusieurs réponses)", ["Les erreurs d'exécution", "Les quotas et coûts", "Le volume traité et le gain réel", "La couleur des modules"], [0, 1, 2], "Les erreurs, quotas et gains sont les trois indicateurs à suivre.", multi=True),
]),
lesson("p2-l3", "Contrat, RGPD et responsabilités", 10, """
> ⚠️ Cette leçon est une **introduction pédagogique, pas un avis juridique**. Pour vos contrats et votre situation, consultez un juriste.

## Votre rôle vis-à-vis des données
Quand vous traitez des données personnelles **pour le compte de votre client**, vous êtes en général **sous-traitant** : le client décide du « pourquoi », vous exécutez. Cela implique, selon les cas, un **accord de sous-traitance (DPA)** et le respect des instructions du client.

## Ce que doit prévoir un contrat de prestation
- **Périmètre** et livrables ; **recette** et critères d'acceptation ;
- **Délais** et **conditions de paiement** ;
- **Propriété** des scénarios, bases et comptes (généralement au client) ;
- **Confidentialité** et **protection des données** ;
- **Responsabilité** : ce que vous garantissez, ce que vous ne garantissez pas (pannes d'un outil tiers, évolutions d'une API) ;
- **Maintenance** : contenu, délais d'intervention, durée ;
- **Fin de contrat** : restitution des accès et de la documentation.

## Bonnes pratiques RGPD
- **Minimiser** les données traitées.
- **Limiter les accès** aux personnes concernées.
- Régler la **durée de conservation** (purge des exécutions et des enregistrements).
- Ne pas envoyer de données sensibles à un service d'IA sans cadre adapté.
- Aider le client à tenir son **registre des traitements**.

## Attestation et certification
Les attestations délivrées par cette plateforme sont des **attestations internes de réussite**. Elles ne sont **pas** des certifications professionnelles reconnues par l'État (RNCP, etc.). Ne les présentez jamais comme telles à vos clients ou employeurs.
""", [
 qcm("q-pr-17", "En traitant des données personnelles pour le compte de votre client, vous êtes généralement…", ["Responsable de traitement unique", "Sous-traitant du client", "Sans obligation", "Propriétaire des données"], 1, "Le client décide des finalités ; vous exécutez selon ses instructions."),
 qcm("q-pr-18", "Une attestation interne de fin de parcours est-elle une certification reconnue par l'État ?", ["Oui, toujours", "Non : c'est une attestation de réussite interne", "Oui si elle porte un code", "Oui si elle est imprimée"], 1, "Seules des certifications enregistrées auprès de l'autorité compétente sont reconnues par l'État."),
 qcm("q-pr-19", "Que prévoir dans le contrat à propos des pannes d'un outil tiers (API modifiée, service indisponible) ?", ["Rien", "Préciser ce que vous garantissez et ce que vous ne garantissez pas", "Promettre zéro panne", "Facturer d'avance toutes les pannes"], 1, "Vous ne maîtrisez pas les outils tiers : la responsabilité doit être clairement délimitée."),
 tf("q-pr-20", "À la fin du contrat, il faut restituer au client les accès et la documentation.", True, "Les scénarios, comptes et documents appartiennent généralement au client."),
 qcm("q-pr-21", "Quelles pratiques RGPD adopter ? (plusieurs réponses)", ["Minimiser les données", "Limiter les accès", "Régler une durée de conservation", "Conserver toutes les données pour toujours « au cas où »"], [0, 1, 2], "Minimisation, accès limités et durée de conservation sont des fondamentaux.", multi=True),
]),
]),
]
