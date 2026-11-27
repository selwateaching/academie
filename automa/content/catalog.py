"""Catalogue des briques (nœuds n8n / modules Make) utilisées par le constructeur de scénarios.

Chaque brique a un nom par plateforme, une icône, une catégorie et des champs de configuration
(listes de choix). Les exercices « build » vérifient le type de brique ET ses réglages.
"""

PLATFORMS = ("n8n", "make")

# Valeurs possibles pour les champs « condition » (union de tous les exercices)
CONDITIONS = [
    "Montant > 1000", "Montant ≤ 1000", "Pièce jointe présente", "Facture non déjà enregistrée",
    "Statut = Embauché", "Solde de congés suffisant", "Date d'échéance dépassée",
    "Échéance dans moins de 60 jours", "Profil correspond au poste", "Statut = Approuvé",
    "E-mail contient « urgent »", "Stock suffisant", "Stock sous le seuil", "Créneau disponible", "Prospect sans réponse",
]
RECIPIENTS = ["Le demandeur", "Le manager", "La comptabilité", "Le client", "Le nouvel employé",
              "Le candidat", "Les participants", "L'équipe IT"]


def N(name_n8n, name_make, icon, cat, fields=None, only=None, tip=""):
    return {"name": {"n8n": name_n8n, "make": name_make}, "icon": icon, "cat": cat,
            "fields": fields or {}, "only": only or list(PLATFORMS), "tip": tip}


def F(label, options):
    return {"label": label, "options": options}


NODES = {
    # ---------- déclencheurs ----------
    "trigger_manual": N("Manual Trigger", "Run once (exécution manuelle)", "▶️", "trigger",
                        tip="Pour tester : on clique, le scénario part."),
    "trigger_schedule": N("Schedule Trigger", "Schedule (planification)", "⏰", "trigger",
                          {"freq": F("Fréquence", ["Toutes les minutes", "Toutes les heures", "Tous les jours", "Chaque lundi", "Chaque 1er du mois"])},
                          tip="Part à heure fixe, sans événement externe."),
    "trigger_webhook": N("Webhook", "Webhooks › Custom webhook", "🪝", "trigger",
                         {"method": F("Méthode HTTP", ["GET", "POST"]),
                          "respond": F("Réponse à l'appelant", ["Immédiatement", "Après le traitement"])},
                         tip="Une URL qui déclenche le scénario dès qu'un autre outil l'appelle (instantané)."),
    "trigger_email": N("Gmail Trigger", "Gmail › Watch Emails", "📧", "trigger",
                       {"filter": F("Filtre", ["Tous les e-mails", "Libellé « Factures »", "Libellé « Candidatures »", "Expéditeur précis"]),
                        "attachments": F("Pièces jointes", ["Ignorer", "Télécharger"])}),
    "trigger_form": N("Form Trigger / Typeform Trigger", "Google Forms / Typeform › Watch Responses", "📝", "trigger",
                      tip="Une réponse de formulaire = un déclenchement."),
    "trigger_sheet_row": N("Google Sheets Trigger", "Google Sheets › Watch New Rows", "📊", "trigger"),
    "trigger_drive_file": N("Google Drive Trigger", "Google Drive › Watch Files", "📁", "trigger"),
    "trigger_calendar": N("Google Calendar Trigger", "Google Calendar › Watch Events", "📅", "trigger"),
    # ---------- actions ----------
    "email_send": N("Gmail › Send", "Gmail › Send an Email", "✉️", "action",
                    {"to": F("Destinataire", RECIPIENTS),
                     "body": F("Contenu", ["Texte fixe", "Texte avec champs dynamiques"])}),
    "sheet_append": N("Google Sheets › Append Row", "Google Sheets › Add a Row", "➕", "action",
                      {"mapping": F("Colonnes", ["Aucune colonne remplie", "Champs mappés (dynamiques)", "Valeurs saisies à la main"])}),
    "sheet_update": N("Google Sheets › Update Row", "Google Sheets › Update a Row", "✏️", "action",
                      {"mapping": F("Colonnes", ["Aucune colonne remplie", "Champs mappés (dynamiques)", "Valeurs saisies à la main"])}),
    "sheet_lookup": N("Google Sheets › Get Row(s)", "Google Sheets › Search Rows", "🔎", "action",
                      tip="Lit une ou plusieurs lignes (par filtre). Peut renvoyer 0, 1 ou N résultats."),
    "drive_upload": N("Google Drive › Upload", "Google Drive › Upload a File", "☁️", "action",
                      {"folder": F("Dossier", ["Racine du Drive", "Dossier par année/mois (dynamique)", "Dossier fixe"]),
                       "name": F("Nom du fichier", ["Nom d'origine", "Nom normalisé (date + fournisseur)"])}),
    "ai_extract": N("Information Extractor (IA)", "OpenAI / Mistral › Extract data", "🧾", "action",
                    {"output": F("Format de sortie", ["Texte libre", "JSON structuré"])},
                    tip="Transforme un document ou un texte en champs exploitables (JSON)."),
    "ai_classify": N("Text Classifier (IA)", "OpenAI › Classify", "🏷️", "action"),
    "ai_summarize": N("Summarization Chain (IA)", "OpenAI › Create a completion", "🧠", "action",
                      {"format": F("Format du résumé", ["Paragraphe", "Liste d'actions avec responsable et échéance"])}),
    "ai_draft": N("Basic LLM Chain (IA)", "OpenAI / Anthropic › Create a completion", "✍️", "action",
                  {"mode": F("Réponse préparée", ["Brouillon enregistré, jamais envoyé seul", "Envoi automatique sans relecture"])},
                  tip="L'IA prépare un brouillon ; un humain relit avant l'envoi."),
    "ai_agent": N("AI Agent", "Make AI Agents", "🤖", "action",
                  {"tools": F("Outils donnés à l'agent", ["Aucun", "Outils limités et validés", "Tous les outils sans validation"]),
                   "human": F("Validation humaine", ["Non", "Oui avant action sensible"])}),
    "slack_post": N("Slack › Send Message", "Slack › Create a Message", "💬", "action",
                    {"channel": F("Destination", ["#general", "Canal dédié (#compta, #rh…)", "Message privé au concerné"])}),
    "http_request": N("HTTP Request", "HTTP › Make a request", "🌐", "action",
                      {"method": F("Méthode", ["GET", "POST"]),
                       "auth": F("Authentification", ["Aucune", "Credential enregistré", "Clé écrite en dur dans l'URL"])},
                      tip="Appelle n'importe quelle API qui n'a pas de connecteur dédié."),
    "set_fields": N("Edit Fields (Set)", "Tools › Set multiple variables", "🧩", "action",
                    {"mode": F("Champs conservés", ["Garder seulement les champs utiles", "Tout garder"])}),
    "filter_if": N("IF", "Filter (sur le lien)", "🔀", "logic",
                   {"condition": F("Condition", CONDITIONS)},
                   tip="Ne laisse passer que ce qui respecte la condition."),
    "router_switch": N("Switch", "Router", "🔱", "logic",
                       {"routes": F("Routes", ["2 routes + route par défaut", "2 routes sans route par défaut", "1 seule route"])},
                       tip="Plusieurs chemins possibles. Prévoir toujours une route par défaut (fallback)."),
    "iterator": N("Split Out", "Iterator", "🔁", "logic", only=["make"],
                  tip="Make : transforme une liste (ex. pièces jointes) en un bundle par élément."),
    "aggregate": N("Aggregate", "Array / Text aggregator", "📦", "logic",
                   tip="Regroupe plusieurs éléments en un seul (liste, tableau HTML…)."),
    "merge_join": N("Merge", "(pas de module : agrégateur + recherche)", "🧲", "logic", only=["n8n"]),
    "wait_delay": N("Wait", "Tools › Sleep / Delay", "⏳", "logic",
                    {"delay": F("Attente", ["1 minute", "1 heure", "3 jours", "Jusqu'à une date précise"])}),
    "approval": N("Gmail › Send and Wait for Response", "Slack/E-mail + Webhook de réponse", "✅", "action",
                  {"to": F("Approbateur", RECIPIENTS)},
                  tip="Met le scénario en pause jusqu'à la réponse d'un humain."),
    "calendar_create": N("Google Calendar › Create Event", "Google Calendar › Create an Event", "🗓️", "action"),
    "crm_create": N("Airtable / Notion › Create or Update", "Airtable / Notion › Create a Record", "🗃️", "action",
                    {"mode": F("Mode", ["Créer toujours", "Chercher puis créer si absent"])},
                    tip="« Chercher puis créer » évite les doublons si le déclencheur part deux fois."),
    "doc_generate": N("Google Docs › Create from template", "Google Docs › Create a Document from a Template", "📄", "action",
                      {"template": F("Modèle", ["Modèle avec champs à remplacer", "Document vierge"])}),
    "task_create": N("Asana / Trello › Create Task", "Asana / Trello › Create a Task", "📌", "action",
                     {"assignee": F("Assigné à", ["Responsable du process", "Le demandeur", "Personne"])}),
    "date_calc": N("Date & Time", "Tools › Set variable (formatDate, addDays…)", "🕒", "action"),
    "data_store": N("Data Table", "Data store", "🗄️", "action",
                    {"op": F("Opération", ["Lire", "Écrire / mettre à jour", "Supprimer"])}),
    "code": N("Code (JavaScript / Python)", "(fonctions Make ou module Make Code)", "🧑‍💻", "action", only=["n8n"]),
    "respond_webhook": N("Respond to Webhook", "Webhooks › Webhook response", "↩️", "action"),
    "error_notify": N("Error Trigger + Slack", "Error handler › Break + notification", "🚨", "error",
                      {"strategy": F("Stratégie", ["Ignorer l'erreur", "Notifier l'équipe", "Reprendre avec une valeur par défaut", "Break (nouvelle tentative automatique)"])}),
}


def node_name(node_id, platform):
    return NODES[node_id]["name"][platform]


def available(platform):
    return [k for k, v in NODES.items() if platform in v["only"]]


def public_catalog():
    return {k: {"name": v["name"], "icon": v["icon"], "cat": v["cat"], "fields": v["fields"],
                "only": v["only"], "tip": v["tip"]} for k, v in NODES.items()}
