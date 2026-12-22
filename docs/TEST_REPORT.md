# RAPPORT DE TESTS — SourceCheck

Date : 22/12/2026
Statut : Phase 15

---

## 1. Résultats des tests exécutés

### Backend (NestJS + Jest)

| Suite | Tests | Réussis | Échoués |
|---|---|---|---|
| UrlValidationService | 13 | 13 | 0 |

**Détail des tests de sécurité (SSRF) — tous passés :**
- Blocage IP loopback (127.0.0.1)
- Blocage IP privée 10.x
- Blocage IP privée 192.168.x
- Blocage IP link-local 169.254.x
- Blocage IP IPv6 loopback (::1)
- Rejet schéma non http(s) (file://)
- Normalisation des URLs YouTube/TikTok/Instagram/Facebook
- Rejet des schémas non http(s)
- Rejet des URLs invalides
- Domaine non supporté → platform null

**Compilation TypeScript** : `tsc --noEmit` → exit 0 (sans erreur).

### Frontend (Next.js)

- Build de production : succès.
- Toutes les pages pré-rendues statiquement (accueil, méthode, à propos, transparence, confidentialité, sécurité, sitemap).
- First Load JS : 89.2 kB (page d'accueil).

### Workers (Python)

- Syntaxe Python : valide (`py_compile` OK).
- Les tests unitaires nécessitent les dépendances (pydantic, httpx) — à exécuter dans Docker.

---

## 2. Couverture de tests

Le backend a une couverture partielle (concentrée sur le module critique `url-validation` pour la sécurité SSRF). Les autres modules (analyse, auth, connecteurs) ont une couverture à améliorer.

---

## 3. Critères de validation des phases

| Phase | Critères | Statut |
|---|---|---|
| Backend | Code compilé, tests SSRF passés | ✅ |
| Frontend | Build de production réussi | ✅ |
| Workers | Syntaxe Python valide, tests à exécuter dans Docker | ⚠️ Dépendances requises |

---

## 4. Prochaines étapes

- Améliorer la couverture des tests (analyse, auth, connecteurs).
- Exécuter les tests workers dans Docker (après `npm install` du backend et build des images workers).
- Tests E2E (parcours complet soumission URL → rapport).
- Tests de charge sur les files d'attente et workers.
- Revue indépendante avant mise en production.