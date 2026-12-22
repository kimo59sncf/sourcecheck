---
name: sourcecheck-security
description: Sécurité applicative, authentification, autorisations, secrets et protection des données pour SourceCheck. À charger pour tout travail de sécurité ou de conformité RGPD.
---

# SourceCheck Security

## Menaces à traiter

- Injection SQL (utiliser ORM/requêtes paramétrées).
- XSS (échappement, CSP).
- CSRF (tokens).
- Rate limiting.
- Validation des URLs.
- **SSRF** : les URLs soumises ne doivent jamais accéder aux services internes, métadonnées cloud ou ressources sensibles.
- Contrôle des redirections.
- Vérification des types de contenu.
- Isolation des workers.
- Gestion sécurisée des secrets.

## SSRF — protection obligatoire

Avant toute requête sortante vers une URL soumise :
1. Valider le schéma (http/https uniquement).
2. Résoudre le DNS et bloquer les IP privées, loopback, link-local, multicast, réservées.
3. Bloquer les redirections vers des adresses internes.
4. Timeout strict.

## Authentification

- Mots de passe hachés (bcrypt/argon2).
- Sessions sécurisées.
- RBAC (Roles/Permissions).
- JWT ou sessions selon le besoin.

## Secrets

- Variables d'environnement uniquement.
- Jamais de secrets dans Git.
- Rotation des clés.

## RGPD

- Minimisation des données.
- Consentement pour les cookies non essentiels.
- Droit à l'effacement.
- Durées de conservation documentées.
- Ne jamais transmettre URLs privées/contenus confidentiels à l'analytics.

## Audit

- Journaliser les actions sensibles (AuditLogs).
- Audit des dépendances (npm audit, pip-audit).