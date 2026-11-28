# AutomaLab — formation n8n & Make pour l'administratif

Plateforme de formation (SaaS) : cours, quiz, **simulateur de scénarios**, 12 missions administratives
sur n8n **et** Make, examens chronométrés, certificats vérifiables, back-office pour le client.

## Contenu pédagogique
7 parcours (Fondamentaux, Make, Airtable, n8n, IA et agents, Projets professionnels, Professionnalisation) · 70 leçons · 250 exercices
(QCM, vrai/faux, ordre, association, trous, expressions n8n/Make/Airtable, « trouver le bug », constructeur de scénario) ·
21 projets à construire sur Make ET n8n · espace projets avec correction · grille de 16 compétences · portfolio · glossaire · comparatif.
Les solutions restent côté serveur (`content/`, corrigées par `grading.py`).
Dossier complet (programme, parcours, durées, offres, architecture) : `docs/programme-et-architecture.md`.
Charte : bleu nuit, turquoise, touche d'orange (thème sombre par défaut, clair au choix).

## Lancer en local
```bash
cd automa && pip install -r requirements.txt && python3 server.py   # http://localhost:5055
python3 -m pytest tests -q
```
Le **premier compte créé devient administrateur** (ou ceux listés dans `ADMIN_EMAILS`).

## Mettre en ligne et payer
Guide pas à pas pour non-développeuse : `docs/DEPLOIEMENT-RENDER.md` (Render, base de données, prix, Stripe en mode test, Chargily en mode test).
Paiement unique par offre ; l'accès n'est ouvert qu'après confirmation relue auprès du prestataire ; accès cumulables (Make + n8n).

## Déployer (Render)
`render.yaml` (racine) déclare le service `automalab` + base PostgreSQL. Variables :

| Variable | Rôle |
|---|---|
| `SECRET_KEY` | sessions (générée par Render) |
| `ADMIN_EMAILS` | administrateurs (séparés par des virgules) |
| `BRAND_NAME`, `BRAND_COLOR`, `BRAND_TAGLINE`, `CERT_ISSUER`, `CONTACT_EMAIL` | marque blanche du client |
| `OPEN_REGISTRATION` | `0` = inscription uniquement avec un code d'organisation |
| `PAID_ACCESS` | `1` = seul le 1er module de chaque parcours est gratuit ; offres `make`, `n8n`, `expert` |
| `PRICE_MAKE`, `PRICE_N8N`, `PRICE_EXPERT` | texte de prix affiché (facultatif) |
| `PRICE_<OFFRE>_EUR`, `PRICE_<OFFRE>_DZD` | prix entiers pour Stripe (euros) et Chargily (dinars) ; <OFFRE> = MAKE, N8N, EXPERT |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | paiement par carte (clé `sk_test_…` en test) |
| `CHARGILY_SECRET_KEY`, `CHARGILY_MODE` | paiement Edahabia / CIB (`test` ou `live`) |
| `DEMO_PAYMENTS` | `0` en production : supprime le bouton « activer sans payer » |
| `BASE_URL` | adresse publique du site (retours de paiement) |
| `ANTHROPIC_API_KEY`, `COACH_MODEL`, `COACH_DAILY_LIMIT` | active le coach IA (facultatif) |
| `ADMIN_RESET_PASSWORD` | mot de passe de secours des admins (à supprimer ensuite) |

## Utilisation par le client
1. Admin → **Organisations** : créer l'organisation (nom, places) → un **code** est généré.
2. Donner le code aux apprenants (inscription). Promouvoir le responsable en **Responsable d'équipe** : il voit uniquement son organisation (progression, export CSV, exercices difficiles).
3. Attestations : examen ≥ 70 % + 80 % des leçons lues ; parcours Projets : 16 projets sur 21 ; diplôme « Expert·e » = toutes les attestations + projet final validé par un correcteur.
4. Admin → **Projets à corriger** : valider ou demander une reprise (note /100 et retour écrit).

## Limites connues (à connaître avant la vente)
- Les attestations sont **internes**, pas des certifications reconnues par l'État (rappelé sur chaque attestation).
- **Aucune vidéo ni capture d'écran** n'est fournie (champ `video` prévu par leçon). Contenu actuel ≈ 12 h de lecture + ≈ 25 h de pratique estimée, soit moins que l'objectif de 70 h.
- Le simulateur n'appelle **aucun vrai outil** : c'est un entraînement. Le modèle n8n exporté est un **squelette** à compléter (credentials, identifiants) ; il n'existe pas d'export Make.
- Paiement : Stripe et Chargily sont branchés mais testés seulement avec un faux prestataire : faire un essai complet en mode test (voir le guide) avant de vendre. Pas de remboursement, facture PDF ni e-mail automatiques.
- Pas d'envoi d'e-mails (mot de passe oublié = demande traitée par l'admin). Contenu modifiable dans `content/*.py` (pas d'éditeur en ligne).
- Les détails d'interface n8n/Make évoluent : faire relire les leçons par un praticien avant mise en production. Page « Confidentialité » = texte type à faire valider juridiquement.
