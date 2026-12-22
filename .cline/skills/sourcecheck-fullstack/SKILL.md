---
name: sourcecheck-fullstack
description: Développement frontend (Next.js), backend (NestJS) et API REST de SourceCheck. À charger pour toute implémentation de fonctionnalité applicative.
---

# SourceCheck Fullstack

## Frontend (Next.js 14 + TypeScript + Tailwind)

- App Router, composants serveur par défaut, composants client uniquement si nécessaire.
- Composants accessibles (ARIA, focus, contrastes).
- Responsive mobile-first.
- Pages : landing, dashboard, formulaire URL, rapport, historique, certificats, paramètres, pages méthodologiques/SEO, centre d'aide.

## Backend (NestJS + Node.js)

- Modules : Auth, Users, Videos, Analysis, Engines, Certificates, Reports, Disputes, Audit, Usage.
- Validation des entrées avec class-validator.
- API REST documentée avec OpenAPI (Swagger).
- Contrôle d'accès RBAC (Roles/Permissions).

## Conventions API

- Préfixe `/api/v1`.
- Réponses JSON cohérentes.
- Gestion d'erreurs centralisée.
- Rate limiting sur les endpoints sensibles.

## Flux d'analyse

1. Soumission URL → validation/normalisation → identification plateforme.
2. Vérification accessibilité → extraction métadonnées autorisées.
3. Création `AnalysisJob` → BullMQ.
4. Workers exécutent les moteurs.
5. Agrégation → rapport + certificat.

## Règles

- Ne jamais exposer de données sensibles.
- Ne jamais remplacer une fonctionnalité réelle par une interface visuelle.
- Chaque élément interactif doit fonctionner réellement.