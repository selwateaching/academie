"""12 missions administratives. Une seule source de vérité :
- page « Modèles » (étapes pas à pas pour n8n et Make, ROI, pièges) ;
- exercices « build » générés pour chaque plateforme (constructeur de scénario) ;
- export n8n (squelette importable).
Étape : (node, cfg, libellé, log, only)  — only = "n8n" / "make" / None
"""


def S(node, label, log, cfg=None, only=None):
    return {"node": node, "label": label, "log": log, "cfg": cfg or {}, "only": only}


RECIPES = [
{"id": "r-factures", "dept": "Finance", "level": "Intermédiaire", "icon": "🧾", "title": "Factures fournisseurs : de l'e-mail au tableau",
 "problem": "Les factures arrivent par e-mail en PDF. Quelqu'un les télécharge, les range, ressaisit montant et fournisseur, puis prévient la compta. 6 minutes par facture, des oublis, des doublons.",
 "volume": "200 factures/mois", "minutes_saved": 6, "hourly": 35,
 "apps": ["Gmail", "Google Drive", "Google Sheets", "Slack", "IA d'extraction"],
 "pitfalls": ["Facture reçue deux fois (doublon)", "PDF sans texte (scan) : prévoir l'OCR", "Facture avec plusieurs pièces jointes"],
 "steps": [
  S("trigger_email", "Nouvel e-mail libellé « Factures » avec pièces jointes", "📧 E-mail de « Bureau Plus » reçu : facture_F-014.pdf", {"filter": ["Libellé « Factures »"], "attachments": ["Télécharger"]}),
  S("iterator", "Une pièce jointe à la fois", "🔁 1 pièce jointe → 1 bundle", only="make"),
  S("ai_extract", "Extraire fournisseur, n°, date, montant (JSON)", "🧾 → {fournisseur: Bureau Plus, numero: F-014, montant: 1280.50}", {"output": ["JSON structuré"]}),
  S("sheet_lookup", "Chercher le n° de facture dans le tableau", "🔎 Recherche de F-014… aucune ligne trouvée"),
  S("filter_if", "Continuer seulement si la facture est nouvelle", "🔀 Facture non déjà enregistrée ✔", {"condition": ["Facture non déjà enregistrée"]}),
  S("drive_upload", "Ranger le PDF dans Drive (année/mois, nom normalisé)", "☁️ Drive › 2025/03/2025-03_BureauPlus_F-014.pdf", {"folder": ["Dossier par année/mois (dynamique)"], "name": ["Nom normalisé (date + fournisseur)"]}),
  S("sheet_append", "Ajouter la ligne dans le tableau de suivi", "➕ Ligne ajoutée : F-014 · Bureau Plus · 1 280,50 €", {"mapping": ["Champs mappés (dynamiques)"]}),
  S("slack_post", "Prévenir la compta dans son canal", "💬 #compta : « Nouvelle facture F-014 »", {"channel": ["Canal dédié (#compta, #rh…)"]}),
 ],
 "roi_note": "200 × 6 min × 35 €/h = 700 € de temps libéré par mois."},
{"id": "r-onboarding", "dept": "RH", "level": "Intermédiaire", "icon": "👋", "title": "Onboarding d'un nouvel employé",
 "problem": "À chaque embauche, il faut créer la fiche, prévenir l'IT, planifier l'accueil et envoyer le message de bienvenue : 10 actions manuelles dispersées, souvent oubliées.",
 "volume": "8 embauches/mois", "minutes_saved": 45, "hourly": 40,
 "apps": ["Google Sheets", "Airtable/Notion", "Gmail", "Asana/Trello", "Google Calendar", "Slack"],
 "pitfalls": ["Fiche créée deux fois", "Statut modifié mais déclencheur déjà passé", "Informations personnelles : limiter l'accès au tableau"],
 "steps": [
  S("trigger_sheet_row", "Nouvelle ligne dans le tableau « Recrutements »", "📊 Nouvelle ligne : Lina Moreau, Chargée de projet, début le 02/04"),
  S("filter_if", "Continuer seulement si statut = Embauché", "🔀 Statut = Embauché ✔", {"condition": ["Statut = Embauché"]}),
  S("crm_create", "Créer la fiche employé (sans doublon)", "🗃️ Fiche « Lina Moreau » créée", {"mode": ["Chercher puis créer si absent"]}),
  S("task_create", "Créer la tâche « Préparer le poste » pour l'IT", "📌 Tâche créée : matériel + accès", {"assignee": ["Responsable du process"]}),
  S("calendar_create", "Planifier la réunion d'accueil", "🗓️ Événement 02/04 9h : Accueil Lina"),
  S("email_send", "Envoyer le message de bienvenue", "✉️ Bienvenue Lina !", {"to": ["Le nouvel employé"], "body": ["Texte avec champs dynamiques"]}),
  S("slack_post", "Annoncer l'arrivée à l'équipe", "💬 #general : « Lina nous rejoint le 2 avril »", {"channel": ["#general"]}),
 ],
 "roi_note": "8 × 45 min × 40 €/h = 240 € par mois, et zéro oubli."},
{"id": "r-conges", "dept": "RH", "level": "Avancé", "icon": "🌴", "title": "Demandes de congés avec validation",
 "problem": "Les demandes arrivent par e-mail, le manager répond quand il peut, personne ne vérifie le solde. Tableau de suivi à jour… parfois.",
 "volume": "60 demandes/mois", "minutes_saved": 12, "hourly": 38,
 "apps": ["Google Forms", "Google Sheets", "Slack/Gmail", "Google Calendar"],
 "pitfalls": ["Manager qui ne répond jamais (prévoir une relance)", "Chevauchement avec un autre congé", "Solde négatif"],
 "steps": [
  S("trigger_form", "Réponse au formulaire de demande de congé", "📝 Demande : Yanis, 14 → 18 avril"),
  S("sheet_lookup", "Lire le solde de congés de l'employé", "🔎 Solde de Yanis : 12 jours"),
  S("filter_if", "Continuer si le solde est suffisant", "🔀 Solde de congés suffisant ✔", {"condition": ["Solde de congés suffisant"]}),
  S("approval", "Demander l'approbation du manager (Approuver/Refuser)", "✅ Message envoyé à la manager… réponse : Approuvé", {"to": ["Le manager"]}),
  S("router_switch", "Orienter : approuvé / refusé / sans réponse", "🔱 Route « Approuvé »", {"routes": ["2 routes + route par défaut"]}),
  S("sheet_update", "Mettre à jour le tableau (statut, solde)", "✏️ Statut : Approuvé · solde 7 j", {"mapping": ["Champs mappés (dynamiques)"]}),
  S("email_send", "Informer l'employé de la décision", "✉️ « Votre congé est approuvé »", {"to": ["Le demandeur"], "body": ["Texte avec champs dynamiques"]}),
 ],
 "roi_note": "60 × 12 min × 38 €/h = 456 € par mois, tableau toujours à jour."},
{"id": "r-notes-frais", "dept": "Finance", "level": "Avancé", "icon": "🧳", "title": "Notes de frais avec seuil de validation",
 "problem": "Les justificatifs arrivent en photo, la compta retape tout et le manager valide tout, même 12 € de taxi.",
 "volume": "120 notes/mois", "minutes_saved": 8, "hourly": 35,
 "apps": ["Formulaire", "IA d'extraction", "Slack/Gmail", "Google Sheets"],
 "pitfalls": ["Photo illisible : route « à vérifier »", "Montant en devise étrangère", "Seuil modifié sans mise à jour du scénario (utiliser une variable)"],
 "steps": [
  S("trigger_form", "Note de frais soumise avec justificatif", "📝 Taxi · justificatif.jpg"),
  S("ai_extract", "Lire le justificatif : montant, date, commerçant", "🧾 → {montant: 1450, date: 2025-03-12}", {"output": ["JSON structuré"]}),
  S("router_switch", "Router : ≤ 1000 € auto / > 1000 € validation / défaut = à vérifier", "🔱 Route « > 1000 € »", {"routes": ["2 routes + route par défaut"]}),
  S("approval", "Demander l'accord du manager", "✅ Accord reçu", {"to": ["Le manager"]}),
  S("sheet_append", "Enregistrer dans le tableau comptable", "➕ Note enregistrée", {"mapping": ["Champs mappés (dynamiques)"]}),
  S("email_send", "Informer le demandeur", "✉️ « Votre note est validée »", {"to": ["Le demandeur"], "body": ["Texte avec champs dynamiques"]}),
 ],
 "roi_note": "120 × 8 min × 35 €/h = 560 € par mois ; les petites dépenses ne bloquent plus."},
{"id": "r-relances", "dept": "Finance", "level": "Intermédiaire", "icon": "💶", "title": "Relances de factures clients impayées",
 "problem": "Chaque lundi, quelqu'un parcourt le tableau, repère les retards et écrit les relances une à une, quand il y pense.",
 "volume": "40 relances/mois", "minutes_saved": 10, "hourly": 35,
 "apps": ["Google Sheets", "Gmail"],
 "pitfalls": ["Relancer deux fois la même facture (marquer « Relancée »)", "Client qui a payé entre-temps", "Ton adapté aux gros clients"],
 "steps": [
  S("trigger_schedule", "Tous les jours à 9 h", "⏰ 09:00", {"freq": ["Tous les jours"]}),
  S("sheet_lookup", "Lire les factures « non payées »", "🔎 12 factures non payées"),
  S("iterator", "Une facture à la fois", "🔁 12 bundles", only="make"),
  S("filter_if", "Garder celles dont l'échéance est dépassée", "🔀 5 factures en retard", {"condition": ["Date d'échéance dépassée"]}),
  S("email_send", "Envoyer la relance au client", "✉️ 5 relances envoyées", {"to": ["Le client"], "body": ["Texte avec champs dynamiques"]}),
  S("sheet_update", "Noter « Relancée le … » dans le tableau", "✏️ 5 lignes mises à jour", {"mapping": ["Champs mappés (dynamiques)"]}),
 ],
 "roi_note": "40 × 10 min × 35 €/h = 233 € par mois, et trésorerie accélérée."},
{"id": "r-tri-support", "dept": "Support", "level": "Intermédiaire", "icon": "📥", "title": "Tri automatique des e-mails entrants",
 "problem": "La boîte contact@ reçoit factures, demandes RH, réclamations et spam. Une personne trie à la main, tous les jours.",
 "volume": "400 e-mails/mois", "minutes_saved": 3, "hourly": 30,
 "apps": ["Gmail", "IA de classification", "Asana/Trello", "Slack"],
 "pitfalls": ["E-mail ambigu : catégorie « à trier »", "Boucle d'accusés de réception (ne pas répondre aux no-reply)"],
 "steps": [
  S("trigger_email", "Nouvel e-mail sur contact@", "📧 « Ma commande n'est jamais arrivée »", {"filter": ["Tous les e-mails"], "attachments": ["Ignorer"]}),
  S("ai_classify", "Classer : Facture / RH / Réclamation / Autre", "🏷️ Catégorie : Réclamation"),
  S("router_switch", "Orienter selon la catégorie (+ défaut)", "🔱 Route « Réclamation »", {"routes": ["2 routes + route par défaut"]}),
  S("task_create", "Créer le ticket pour le responsable support", "📌 Ticket #482 créé", {"assignee": ["Responsable du process"]}),
  S("slack_post", "Alerter le canal dédié", "💬 #support : nouvelle réclamation", {"channel": ["Canal dédié (#compta, #rh…)"]}),
  S("email_send", "Accuser réception au client", "✉️ « Nous avons bien reçu votre demande »", {"to": ["Le client"], "body": ["Texte avec champs dynamiques"]}),
 ],
 "roi_note": "400 × 3 min × 30 €/h = 600 € par mois."},
{"id": "r-archivage", "dept": "Administration", "level": "Débutant", "icon": "🗂️", "title": "Archivage automatique des documents",
 "problem": "Les fichiers s'accumulent dans un dossier « À ranger ». Retrouver un contrat de 2023 prend dix minutes.",
 "volume": "300 fichiers/mois", "minutes_saved": 2, "hourly": 30,
 "apps": ["Google Drive", "IA de classification", "Google Sheets"],
 "pitfalls": ["Noms de fichiers en double", "Classement erroné : conserver un journal pour corriger"],
 "steps": [
  S("trigger_drive_file", "Nouveau fichier dans « À ranger »", "📁 scan_0231.pdf déposé"),
  S("ai_classify", "Déterminer le type de document", "🏷️ Type : Contrat"),
  S("date_calc", "Calculer année et mois", "🕒 2025 / 03"),
  S("drive_upload", "Déplacer vers Type/Année/Mois avec nom normalisé", "☁️ Contrats/2025/03/2025-03_Contrat_Alpha.pdf", {"folder": ["Dossier par année/mois (dynamique)"], "name": ["Nom normalisé (date + fournisseur)"]}),
  S("sheet_append", "Journaliser dans l'index des documents", "➕ Index mis à jour", {"mapping": ["Champs mappés (dynamiques)"]}),
 ],
 "roi_note": "300 × 2 min × 30 €/h = 300 € par mois, et des documents retrouvables."},
{"id": "r-compte-rendu", "dept": "Direction", "level": "Intermédiaire", "icon": "📝", "title": "Compte-rendu de réunion et actions",
 "problem": "Après chaque réunion, quelqu'un rédige le compte-rendu, liste les actions et relance. Souvent trois jours plus tard.",
 "volume": "30 réunions/mois", "minutes_saved": 25, "hourly": 45,
 "apps": ["Google Calendar", "API de transcription", "IA de résumé", "Asana/Trello", "Gmail"],
 "pitfalls": ["Consentement à l'enregistrement et RGPD", "Transcription erronée : relecture avant envoi large"],
 "steps": [
  S("trigger_calendar", "Réunion terminée (événement)", "📅 « Comité projet » terminée"),
  S("http_request", "Récupérer la transcription via l'API", "🌐 GET /transcripts/42 → 200 OK", {"method": ["GET"], "auth": ["Credential enregistré"]}),
  S("ai_summarize", "Résumer : décisions + actions (responsable, échéance)", "🧠 5 actions identifiées", {"format": ["Liste d'actions avec responsable et échéance"]}),
  S("task_create", "Créer une tâche par action", "📌 5 tâches créées", {"assignee": ["Responsable du process"]}),
  S("email_send", "Envoyer le compte-rendu aux participants", "✉️ Compte-rendu envoyé", {"to": ["Les participants"], "body": ["Texte avec champs dynamiques"]}),
 ],
 "roi_note": "30 × 25 min × 45 €/h = 563 € par mois."},
{"id": "r-rapport", "dept": "Direction", "level": "Intermédiaire", "icon": "📈", "title": "Rapport hebdomadaire automatique",
 "problem": "Chaque lundi, un collègue compile des chiffres de trois tableaux dans un document pour la direction.",
 "volume": "4 rapports/mois", "minutes_saved": 90, "hourly": 45,
 "apps": ["Google Sheets", "IA de résumé", "Google Docs", "Gmail"],
 "pitfalls": ["Chiffres sources incohérents : contrôler avant de publier", "Rapport envoyé à la mauvaise liste"],
 "steps": [
  S("trigger_schedule", "Chaque lundi à 7 h", "⏰ Lundi 07:00", {"freq": ["Chaque lundi"]}),
  S("sheet_lookup", "Lire les indicateurs de la semaine", "🔎 38 lignes lues"),
  S("aggregate", "Regrouper en un seul jeu de données", "📦 38 lignes → 1 jeu de données"),
  S("ai_summarize", "Rédiger la synthèse", "🧠 Synthèse rédigée (paragraphe)", {"format": ["Paragraphe"]}),
  S("doc_generate", "Générer le rapport depuis un modèle", "📄 Rapport semaine 13 créé", {"template": ["Modèle avec champs à remplacer"]}),
  S("email_send", "Envoyer au manager", "✉️ Rapport envoyé", {"to": ["Le manager"], "body": ["Texte avec champs dynamiques"]}),
 ],
 "roi_note": "4 × 90 min × 45 €/h = 270 € par mois, et le rapport est prêt avant l'arrivée de la direction."},
{"id": "r-contrats", "dept": "Juridique", "level": "Intermédiaire", "icon": "📜", "title": "Alertes d'échéance de contrats",
 "problem": "Un contrat fournisseur se renouvelle tacitement parce que personne n'avait noté la date de préavis.",
 "volume": "50 contrats suivis", "minutes_saved": 30, "hourly": 50,
 "apps": ["Google Sheets", "Gmail", "Google Calendar"],
 "pitfalls": ["Date au mauvais format", "Alerte répétée chaque jour (marquer « Alerté »)", "Responsable parti : prévoir un destinataire de repli"],
 "steps": [
  S("trigger_schedule", "Tous les jours à 8 h", "⏰ 08:00", {"freq": ["Tous les jours"]}),
  S("sheet_lookup", "Lire le registre des contrats", "🔎 50 contrats"),
  S("iterator", "Un contrat à la fois", "🔁 50 bundles", only="make"),
  S("filter_if", "Garder ceux qui expirent dans moins de 60 jours", "🔀 3 contrats concernés", {"condition": ["Échéance dans moins de 60 jours"]}),
  S("email_send", "Alerter le responsable", "✉️ 3 alertes envoyées", {"to": ["Le manager"], "body": ["Texte avec champs dynamiques"]}),
  S("calendar_create", "Poser un rappel dans l'agenda", "🗓️ Rappel « Préavis contrat Alpha »"),
  S("sheet_update", "Marquer « Alerté » dans le registre", "✏️ 3 lignes mises à jour", {"mapping": ["Champs mappés (dynamiques)"]}),
 ],
 "roi_note": "Un seul renouvellement évité peut représenter plusieurs milliers d'euros."},
{"id": "r-candidatures", "dept": "RH", "level": "Avancé", "icon": "🧑‍💼", "title": "Tri des candidatures reçues par e-mail",
 "problem": "Chaque offre reçoit 80 CV par e-mail. Le tri initial bloque l'équipe RH pendant des heures.",
 "volume": "300 CV/mois", "minutes_saved": 4, "hourly": 40,
 "apps": ["Gmail", "IA d'extraction", "Airtable/Notion", "Slack"],
 "pitfalls": ["Décision automatisée de rejet : toujours une relecture humaine", "Données personnelles : durée de conservation", "Biais : ne jamais filtrer sur des critères discriminatoires"],
 "steps": [
  S("trigger_email", "Nouvel e-mail libellé « Candidatures » avec CV", "📧 Candidature de A. Ndiaye + cv.pdf", {"filter": ["Libellé « Candidatures »"], "attachments": ["Télécharger"]}),
  S("ai_extract", "Extraire compétences, expérience, coordonnées (JSON)", "🧾 → {expérience: 4 ans, compétences: [...]}", {"output": ["JSON structuré"]}),
  S("filter_if", "Garder si le profil correspond au poste (sinon à relire)", "🔀 Profil correspond au poste ✔", {"condition": ["Profil correspond au poste"]}),
  S("crm_create", "Créer/mettre à jour la fiche candidat", "🗃️ Fiche A. Ndiaye créée", {"mode": ["Chercher puis créer si absent"]}),
  S("email_send", "Accuser réception au candidat", "✉️ « Candidature bien reçue »", {"to": ["Le candidat"], "body": ["Texte avec champs dynamiques"]}),
  S("slack_post", "Prévenir l'équipe RH", "💬 #rh : nouveau profil à examiner", {"channel": ["Canal dédié (#compta, #rh…)"]}),
 ],
 "roi_note": "300 × 4 min × 40 €/h = 800 € par mois ; chaque candidat reçoit un accusé de réception."},
{"id": "r-webhook-demande", "dept": "IT / Opérations", "level": "Avancé", "icon": "🪝", "title": "Portail interne : demande reçue par webhook",
 "problem": "Un formulaire interne (outil maison) doit créer une fiche dans la base de suivi et répondre « reçu » avec un numéro de dossier.",
 "volume": "150 demandes/mois", "minutes_saved": 5, "hourly": 40,
 "apps": ["Webhook", "Airtable/Notion", "Réponse HTTP"],
 "pitfalls": ["Webhook sans secret partagé", "Envoi en double par l'appelant : chercher puis créer", "Réponse trop lente : répondre dès l'enregistrement"],
 "steps": [
  S("trigger_webhook", "Recevoir la demande (POST)", "🪝 POST /demande {nom: …, objet: …}", {"method": ["POST"], "respond": ["Après le traitement"]}),
  S("set_fields", "Garder seulement les champs utiles", "🧩 3 champs conservés", {"mode": ["Garder seulement les champs utiles"]}),
  S("crm_create", "Créer la fiche (sans doublon)", "🗃️ Dossier D-2025-077 créé", {"mode": ["Chercher puis créer si absent"]}),
  S("respond_webhook", "Répondre à l'appelant avec le n° de dossier", "↩️ 200 OK {dossier: D-2025-077}"),
 ],
 "roi_note": "150 × 5 min × 40 €/h = 500 € par mois."},
]


from .recipes2 import RECIPES2  # noqa: E402
RECIPES.extend(RECIPES2)


def roi(recipe):
    n = {"200 factures/mois": 200}
    import re
    m = re.match(r"(\d+)", recipe["volume"])
    count = int(m.group(1)) if m else 0
    return round(count * recipe["minutes_saved"] * recipe["hourly"] / 60)


def steps_for(recipe, platform):
    return [s for s in recipe["steps"] if s["only"] in (None, platform)]
