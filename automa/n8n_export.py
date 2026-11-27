"""Export d'une mission en squelette de workflow n8n (JSON importable via « Import from file »).

C'est un SQUELETTE : les briques sont posées dans le bon ordre avec leurs noms, mais les credentials,
les identifiants de feuilles/dossiers et les expressions restent à renseigner après l'import.
"""
import uuid

import content
from content import catalog
from content.recipes import steps_for

TYPES = {
    "trigger_manual": ("n8n-nodes-base.manualTrigger", 1),
    "trigger_schedule": ("n8n-nodes-base.scheduleTrigger", 1.2),
    "trigger_webhook": ("n8n-nodes-base.webhook", 2),
    "trigger_email": ("n8n-nodes-base.gmailTrigger", 1.2),
    "trigger_form": ("n8n-nodes-base.formTrigger", 2.2),
    "trigger_sheet_row": ("n8n-nodes-base.googleSheetsTrigger", 1),
    "trigger_drive_file": ("n8n-nodes-base.googleDriveTrigger", 1),
    "trigger_calendar": ("n8n-nodes-base.googleCalendarTrigger", 1),
    "email_send": ("n8n-nodes-base.gmail", 2.1),
    "sheet_append": ("n8n-nodes-base.googleSheets", 4.5),
    "sheet_update": ("n8n-nodes-base.googleSheets", 4.5),
    "sheet_lookup": ("n8n-nodes-base.googleSheets", 4.5),
    "drive_upload": ("n8n-nodes-base.googleDrive", 3),
    "slack_post": ("n8n-nodes-base.slack", 2.3),
    "http_request": ("n8n-nodes-base.httpRequest", 4.2),
    "set_fields": ("n8n-nodes-base.set", 3.4),
    "filter_if": ("n8n-nodes-base.if", 2.2),
    "router_switch": ("n8n-nodes-base.switch", 3.2),
    "aggregate": ("n8n-nodes-base.aggregate", 1),
    "wait_delay": ("n8n-nodes-base.wait", 1.1),
    "approval": ("n8n-nodes-base.gmail", 2.1),
    "calendar_create": ("n8n-nodes-base.googleCalendar", 1.3),
    "crm_create": ("n8n-nodes-base.airtable", 2.1),
    "doc_generate": ("n8n-nodes-base.googleDocs", 2),
    "respond_webhook": ("n8n-nodes-base.respondToWebhook", 1.1),
    "date_calc": ("n8n-nodes-base.dateTime", 2),
}
OPERATIONS = {
    "sheet_append": {"operation": "append", "resource": "sheet"},
    "sheet_update": {"operation": "update", "resource": "sheet"},
    "sheet_lookup": {"operation": "read", "resource": "sheet"},
    "approval": {"resource": "message", "operation": "sendAndWait"},
    "email_send": {"resource": "message", "operation": "send"},
}


def build_workflow(recipe):
    nodes, connections, prev = [], {}, None
    steps = steps_for(recipe, "n8n")
    for i, s in enumerate(steps):
        ntype, ver = TYPES.get(s["node"], ("n8n-nodes-base.noOp", 1))
        name = f"{i + 1}. {s['label']}"[:80]
        cfg = "; ".join(f"{catalog.NODES[s['node']]['fields'][k]['label']} = {v[0]}" for k, v in s["cfg"].items())
        note = f"{catalog.NODES[s['node']]['name']['n8n']}" + (f" — réglages : {cfg}" if cfg else "")
        if s["node"].startswith("ai_"):
            note = "À CONFIGURER : " + catalog.NODES[s["node"]]["name"]["n8n"] + " (nœud IA + modèle) — " + s["label"]
        nodes.append({"id": str(uuid.uuid5(uuid.NAMESPACE_URL, f"{recipe['id']}-{i}")), "name": name, "type": ntype,
                      "typeVersion": ver, "position": [240 * i, 300],
                      "parameters": dict(OPERATIONS.get(s["node"], {})), "notes": note, "notesInFlow": True})
        if prev:
            connections[prev] = {"main": [[{"node": name, "type": "main", "index": 0}]]}
        prev = name
    nodes.append({"id": str(uuid.uuid5(uuid.NAMESPACE_URL, f"{recipe['id']}-note")), "name": "Pense-bête", "type": "n8n-nodes-base.stickyNote",
                  "typeVersion": 1, "position": [0, 60], "parameters": {
                      "width": 560, "height": 200,
                      "content": f"## {recipe['title']}\nSquelette généré par AutomaLab.\n- Renseignez les credentials de chaque nœud\n- Choisissez les feuilles / dossiers / canaux\n- Remplacez les expressions {{{{ }}}} par vos champs\n- Testez avec des données épinglées, puis activez"}})
    return {"name": recipe["title"], "nodes": nodes, "connections": connections, "active": False,
            "settings": {"executionOrder": "v1"}, "pinData": {}, "meta": {"templateCredsSetupCompleted": False}}
