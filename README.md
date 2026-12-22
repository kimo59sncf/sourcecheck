# SourceCheck

Plateforme professionnelle de vérification technique de vidéos accessible par URL.

SourceCheck aide les utilisateurs à comprendre si une vidéo présente des indices de génération artificielle, de manipulation ou d'altération, si une source originale identifiable existe, et quelles sont les limites de l'analyse.

## Statut du projet

Voir [`docs/PROJECT_STATUS.md`](docs/PROJECT_STATUS.md).

## Documentation

- [`docs/AUDIT_INITIAL.md`](docs/AUDIT_INITIAL.md) — Audit initial (dépôt + VPS)
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Architecture technique
- [`docs/DECISIONS.md`](docs/DECISIONS.md) — Décisions techniques
- [`docs/RISKS.md`](docs/RISKS.md) — Analyse des risques

## Principes

1. **Honnêteté technique** : ne jamais prétendre analyser ce qui n'est pas accessible.
2. **Respect des CGU** : pas de contournement de DRM, CAPTCHA ou restrictions.
3. **Éthique** : pas de reconnaissance faciale nominative, pas de biométrie.
4. **Traçabilité** : chaque résultat contient méthode, sources, confiance, limites.

## Stack

- Frontend : Next.js + TypeScript + Tailwind CSS
- Backend : NestJS + Node.js
- Workers IA : Python + FastAPI + FFmpeg
- Données : PostgreSQL + Redis + BullMQ
- Déploiement : Docker Compose

## Licence

Propriétaire — tous droits réservés.