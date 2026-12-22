# ARCHITECTURE DE ROUTAGE IA — SourceCheck

Date : 22/12/2026
Statut : Phase 5

---

## 1. Contexte

ClinePass est le fournisseur principal actuel pour les tâches de programmation. Son arrêt est annoncé au **15/01/2027**. Il faut construire une infrastructure indépendante, multi-fournisseurs, avec fallbacks.

### Vérifications effectuées

| Endpoint | Résultat |
|---|---|
| `https://api.cline.bot/api/v1/chat/completions` (POST, sans clé) | HTTP 401 (clé requise — endpoint actif) |
| `https://openrouter.ai/api/v1/models` (GET, sans clé) | HTTP 200 (accessible) |

L'en-tête `X-Response-Format: openai` et les identifiants `cline-pass/...` sont documentés mais **non testables sans clé valide**. Aucune clé n'est disponible dans l'environnement ; l'intégration ClinePass réelle sera validée lorsque les identifiants seront fournis.

---

## 2. Objectifs

- Découvrir, comparer, tester les modèles disponibles.
- Mesurer latence, disponibilité, coûts.
- Sélectionner automatiquement un modèle approprié.
- Prévoir des fallbacks.
- Éviter les modèles indisponibles.
- Conserver les résultats d'évaluation.

---

## 3. Architecture cible

```
┌─────────────────────────────────────────────────────────────┐
│                    Application SourceCheck                   │
│              (backend NestJS / workers Python)              │
└──────────────────────────┬──────────────────────────────────┘
                           │ appels LLM (format OpenAI)
┌──────────────────────────▼──────────────────────────────────┐
│                    Routeur IA (LiteLLM)                     │
│   - multi-fournisseurs                                      │
│   - profils de routage                                      │
│   - fallbacks, timeouts, retries                            │
│   - limites de consommation                                 │
│   - logs, métriques, coûts                                  │
└───────┬──────────────┬──────────────┬──────────────┬────────┘
        │              │              │              │
┌───────▼──────┐ ┌─────▼─────┐ ┌──────▼──────┐ ┌────▼─────┐
│ ClinePass    │ │ OpenRouter│ │ OpenRouter  │ │ Modèles  │
│ (jusqu'au    │ │ (payant)  │ │ Free        │ │ locaux   │
│  15/01/2027) │ │           │ │             │ │ (si res.)│
└──────────────┘ └───────────┘ └─────────────┘ └──────────┘
```

---

## 4. Profils de routage

| Profil | Usage | Priorité de modèle |
|---|---|---|
| `reasoning` | Architecture, raisonnement complexe | Modèle fort (ex. Claude/GPT) |
| `frontend` | Développement frontend | Modèle équilibré |
| `backend` | Développement backend | Modèle équilibré |
| `testing` | Génération de tests | Modèle économique |
| `security` | Revue de sécurité | Modèle fort |
| `documentation` | Documentation | Modèle économique |
| `seo-geo` | SEO et GEO | Modèle économique |
| `simple` | Tâches simples/répétitives | Modèle gratuit/économique |

**Règle** : ne pas utiliser systématiquement le modèle le plus coûteux.

---

## 5. Fournisseurs

### 5.1 ClinePass (principal actuel, jusqu'au 15/01/2027)
- Endpoint : `https://api.cline.bot/api/v1/chat/completions`
- En-tête : `X-Response-Format: openai`
- Identifiants : `cline-pass/...`
- **Statut** : actif (401 sans clé). Intégration réelle à valider avec clé.

### 5.2 OpenRouter
- Endpoint : `https://openrouter.ai/api/v1`
- Accès gratuit à la liste des modèles (vérifié).
- Modèles gratuits et payants.

### 5.3 OpenRouter Free
- Modèles gratuits avec quotas variables.
- Non garanti permanent.

### 5.4 API externes compatibles OpenAI
- Tout fournisseur exposant un endpoint compatible OpenAI.

### 5.5 Modèles locaux
- Uniquement si les ressources le permettent (le VPS est limité : 1 vCPU / 1.9 Go RAM).

---

## 6. LiteLLM comme routeur central

LiteLLM (BerriAI) est le candidat principal. Fonctionnalités :
- 100+ fournisseurs LLM en format OpenAI.
- Cost tracking, guardrails, load balancing, fallbacks, logging.
- Cœur Rust récent (performances).

**Points d'attention** :
- Licence custom (NOASSERTION) — à vérifier avant usage commercial.
- Consommation de ressources (le VPS est limité).

**Alternative** : `humantonylee/free-router` (Apache-2.0) si LiteLLM s'avère trop lourd.

**Complément** : `sstpnk/free-ai-model-router` (MIT) pour la découverte/benchmark de modèles gratuits et la génération de config LiteLLM.

---

## 7. Mécanismes de résilience

- **Fallbacks** : chaîne de modèles par profil.
- **Timeouts** : par profil.
- **Retries** : avec backoff exponentiel.
- **Limites de consommation** : budget par utilisateur/analyse.
- **Circuit breaker** : désactiver temporairement un fournisseur indisponible.
- **Health checks** : vérification périodique de disponibilité.

---

## 8. Persistance

Enregistrer dans PostgreSQL :
- Modèles disponibles.
- Résultats des tests (latence, qualité, coût).
- Configuration des routes.
- Dernières disponibilités.
- Erreurs.
- Coûts estimés.
- Historique des changements.

---

## 9. Plan de migration ClinePass

1. **Maintenant** : utiliser ClinePass comme fournisseur principal pour les tâches compatibles.
2. **Préparer** : configurer LiteLLM avec OpenRouter + fallbacks.
3. **Tester** : évaluer chaque fournisseur avant activation.
4. **Basculer** : avant le 15/01/2027, activer les routes alternatives.
5. **Surveiller** : disponibilité, coûts, qualité.

---

## 10. Blocages

- **Clé ClinePass** : non disponible dans l'environnement. L'intégration réelle nécessite les identifiants.
- **Clés OpenRouter/autres** : non disponibles. Aucune dépense ne sera engagée sans autorisation.
- **Licence LiteLLM** : à vérifier avant usage en production.

L'architecture est prête ; l'activation des fournisseurs réels dépend de la fourniture des clés API.