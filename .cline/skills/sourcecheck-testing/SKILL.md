---
name: sourcecheck-testing
description: Tests unitaires, intégration, E2E, tests de charge et non-régression pour SourceCheck. À charger pour toute stratégie ou implémentation de tests.
---

# SourceCheck Testing

## Types de tests

### Tests unitaires
- Fonctions, règles, moteurs d'analyse.
- Framework : Jest (Node) / pytest (Python).

### Tests d'intégration
- API, base de données, Redis, workers.
- Tester les flux réels avec conteneurs de test.

### Tests E2E
- Parcours complet utilisateur (soumission URL → rapport).
- Framework : Playwright.

### Tests sécurité
- Vulnérabilités, contrôles d'accès, SSRF.
- Tester le blocage des IP privées.

### Tests SEO
- Métadonnées, canonical, sitemap, robots, données structurées, indexabilité, liens cassés, redirections, performance.

### Tests Analytics
- Événements déclenchés correctement, sans fuite de données personnelles.

### Tests de charge
- Files d'attente, workers, limites de ressources.

## Règles

- Ne jamais déclarer une fonctionnalité terminée sans test.
- Ne jamais modifier les assertions de test pour masquer un bug.
- Revue indépendante avant chaque mise en production.
- Rapport dans `docs/TEST_REPORT.md`.