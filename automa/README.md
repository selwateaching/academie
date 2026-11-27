# AutomaLab — formation n8n & Make pour l'administratif

Plateforme de formation (SaaS) : cours, quiz, **simulateur de scénarios**, 12 missions administratives
sur n8n **et** Make, examens chronométrés, certificats vérifiables, back-office pour le client.

## Contenu pédagogique
5 parcours · 14 modules · 44 leçons · 155 exercices (QCM, vrai/faux, ordre, association, trous,
expressions `{{ }}`, « trouver le bug », constructeur de scénario) · glossaire (50 termes) · comparatif n8n/Make.
Les solutions restent côté serveur (`content/`, corrigées par `grading.py`).

## Lancer en local
```bash
cd automa && pip install -r requirements.txt && python3 server.py   # http://localhost:5055
python3 -m pytest tests -q
```
Le **premier compte créé devient administrateur** (ou ceux listés dans `ADMIN_EMAILS`).

## Déployer (Render)
`render.yaml` (racine) déclare le service `automalab` + base PostgreSQL. Variables :

| Variable | Rôle |
|---|---|
| `SECRET_KEY` | sessions (générée par Render) |
| `ADMIN_EMAILS` | administrateurs (séparés par des virgules) |
| `BRAND_NAME`, `BRAND_COLOR`, `BRAND_TAGLINE`, `CERT_ISSUER`, `CONTACT_EMAIL` | marque blanche du client |
| `OPEN_REGISTRATION` | `0` = inscription uniquement avec un code d'organisation |
| `PAID_ACCESS` | `1` = seul le 1er module de chaque parcours est gratuit |
| `ANTHROPIC_API_KEY`, `COACH_MODEL`, `COACH_DAILY_LIMIT` | active le coach IA (facultatif) |
| `ADMIN_RESET_PASSWORD` | mot de passe de secours des admins (à supprimer ensuite) |

## Utilisation par le client
1. Admin → **Organisations** : créer l'organisation (nom, places) → un **code** est généré.
2. Donner le code aux apprenants (inscription). Promouvoir le responsable en **Responsable d'équipe** : il voit uniquement son organisation (progression, export CSV, exercices difficiles).
3. Certificats : examen ≥ 70 % + 80 % des leçons lues ; parcours Missions : 10 missions sur 12 ; diplôme final avec les 5.

## Limites connues (à connaître avant la vente)
- Le simulateur n'appelle **aucun vrai outil** : c'est un entraînement. Le modèle n8n exporté est un **squelette** à compléter (credentials, identifiants) ; il n'existe pas d'export Make.
- Le bouton « offre complète » est une **démo sans paiement** : brancher Stripe/Chargily avant de vendre.
- Pas d'envoi d'e-mails (mot de passe oublié = demande traitée par l'admin). Contenu modifiable dans `content/*.py` (pas d'éditeur en ligne).
- Les détails d'interface n8n/Make évoluent : faire relire les leçons par un praticien avant mise en production. Page « Confidentialité » = texte type à faire valider juridiquement.
