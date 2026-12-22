# SÉCURITÉ ET RGPD — SourceCheck

Date : 22/12/2026
Statut : Phase 14

---

## 1. Analyse des risques de sécurité

### SSRF (Server-Side Request Forgery)

C'est le risque critique identifié. Les URLs soumises par les utilisateurs ne doivent jamais permettre d'accéder aux services internes, métadonnées cloud ou ressources sensibles du serveur.

**Mécanismes de protection implémentés :**
- Validation du schéma (http/https uniquement).
- Résolution DNS et blocage des IP privées (RFC 1918 : 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16), loopback, link-local, multicast, réservées.
- Blocage des redirections vers des adresses internes (via httpx avec suivi limité).
- Timeout strict (10s) sur toutes les requêtes sortantes.

**Fichier concerné** : `apps/backend/src/url-validation/url-validation.service.ts`

### Autres menaces

| Menace | Protection |
|---|---|
| Injection SQL | TypeORM avec requêtes paramétrées, pas de concaténation SQL brute |
| XSS | Échappement automatique de React/Next.js, CSP à ajouter |
| CSRF | Tokens CSRF à implémenter sur les endpoints mutateurs |
| Rate limiting | À implémenter sur les endpoints d'analyse |
| Validation des URLs | `UrlValidationService` (schéma, plateforme, SSRF) |
| Contrôle des redirections | httpx timeout et validation de destination |
| Vérification des types de contenu | Validation des réponses HTTP |
| Isolation des workers | Conteneurs Docker séparés pour l'analyse |
| Gestion des secrets | Variables d'environnement uniquement, pas de secrets dans Git |
| Authentification robuste | Mots de passe hachés bcrypt, JWT |
| Gestion des sessions | JWT avec expiration 7j |
| Permissions | RBAC (Roles/Permissions) |
| Audit des dépendances | `npm audit` à exécuter régulièrement |

---

## 2. Authentification et autorisation

- Mots de passe hachés (bcrypt, coût 12).
- Sessions via JWT (expération 7 jours).
- RBAC : rôles `admin` et `user`, permissions granulaires.
- Contrôle d'accès sur chaque endpoint sensible.

---

## 3. RGPD — Minimisation des données

| Donnée | Justification | Conservation |
|---|---|---|
| URL soumise | Nécessaire à l'analyse | Durée limitée (à définir) |
| Métadonnées publiques | Analyse technique | Durée limitée |
| Email (compte) | Authentification | Jusqu'à suppression du compte |
| Résultats d'analyse | Rapport utilisateur | Durée limitée |
| AuditLogs | Traçabilité sécurité | Durée légale |

- Pas de reconnaissance faciale nominative.
- Pas de base biométrique.
- Pas de certification de personnes.
- Pas de verdict religieux ou doctrinal.

---

## 4. Droits des utilisateurs

- Droit d'accès, de rectification, d'effacement (suppression du compte et des analyses associées).
- Droit d'opposition.
- Portabilité des données (export des résultats d'analyse).

---

## 5. Consentement et cookies

- Cookies strictement nécessaires uniquement (session).
- Gestion du consentement pour les cookies non essentiels (analytics).
- Respect du refus des cookies non essentiels.

---

## 6. Blocages

- Aucune clé de chiffrement/secret n'est fournie dans l'environnement.
- Le module d'authentification complet (inscription, liaison avec la BDD `users`) est un placeholder à finaliser en production.
- Aucune dépense payante engagée sans autorisation.