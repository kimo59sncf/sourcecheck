---
name: sourcecheck-quality-review
description: Revue indépendante du code, détection des régressions et validation des livrables pour SourceCheck. À charger avant toute mise en production.
---

# SourceCheck Quality Review

## Objectif

Revue indépendante du code avant chaque mise en production.

## Points de contrôle

- Fonctionnalités réellement implémentées (pas de simulation).
- Tests exécutés et résultats.
- Détection des régressions.
- Sécurité (SSRF, XSS, SQLi, secrets).
- Performance.
- Accessibilité.
- Cohérence avec l'architecture.

## Critères de validation d'une phase

- La fonctionnalité est testée.
- Aucune régression introduite.
- La documentation est à jour.
- Les décisions sont enregistrées.

## Règles

- Ne jamais déclarer une fonctionnalité terminée sans test.
- Ne jamais présenter une fonctionnalité simulée comme opérationnelle.
- Signaler les problèmes bloquants.