"""Grille de compétences : chaque compétence est calculée à partir de la progression réelle (leçons lues + exercices réussis)."""
SKILLS = [
    ("c01", "Comprendre la logique d'automatisation", "Déclencheurs, actions, données, API, JSON, authentification.", ["m-f1"]),
    ("c02", "Identifier et chiffrer une automatisation", "Choisir les bons process, cartographier, calculer le ROI.", ["m-f2"]),
    ("c03", "Construire des scénarios Make", "Modules, bundles, mapping, fonctions, planification.", ["m-k1", "m-k2"]),
    ("c04", "Orienter et répéter avec Make", "Filtres, routeurs, itérateurs, agrégateurs, webhooks.", ["m-k3"]),
    ("c05", "Fiabiliser un scénario Make", "Gestionnaires d'erreur, exécutions incomplètes, production.", ["m-k4"]),
    ("c06", "Construire des workflows n8n", "Interface, nœuds, tests, activation.", ["m-n1"]),
    ("c07", "Maîtriser données et expressions n8n", "Items, JSON, expressions, IF/Switch/Merge, Code.", ["m-n2"]),
    ("c08", "Connecter des outils et des API avec n8n", "Gmail, Sheets, Drive, webhooks, HTTP, approbations.", ["m-n3"]),
    ("c09", "Fiabiliser et sécuriser n8n", "Erreurs, sous-workflows, auto-hébergement, sauvegardes.", ["m-n4"]),
    ("c10", "Modéliser une base Airtable", "Tables, champs, relations, lookup et rollup.", ["m-at1"]),
    ("c11", "Calculer et présenter avec Airtable", "Formules, vues, formulaires, interfaces.", ["m-at2"]),
    ("c12", "Automatiser et connecter Airtable", "Automatisations natives, API, Make/n8n sans doublons.", ["m-at3"]),
    ("c13", "Intégrer l'IA dans un scénario", "Extraction, classification, API de modèles, prompts, JSON.", ["m-a1", "m-a2"]),
    ("c14", "Réaliser des projets professionnels", "Facturation, CRM, rendez-vous, stock, secteurs, système complet.", ["m-x1", "m-x2", "m-x3", "m-x4", "m-x5", "m-x6"]),
    ("c15", "Concevoir et chiffrer pour un client", "Découverte, cahier des charges, proposition.", ["m-p1"]),
    ("c16", "Livrer, documenter et maintenir", "Tests, recette, documentation, maintenance, contrat, RGPD.", ["m-p2"]),
]
RUBRIC = [
    "Cahier des charges clair (objectif, périmètre, exclusions)",
    "Scénario fonctionnel de bout en bout",
    "Gestion des erreurs et des exceptions",
    "Sécurité et RGPD (accès, données, durée de conservation)",
    "Documentation et plan de tests",
    "Valeur métier chiffrée (ROI)",
]
