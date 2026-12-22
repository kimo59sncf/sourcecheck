# ARCHITECTURE — SourceCheck

Date : 22/12/2026
Statut : Phase 2

---

## 1. Vue d'ensemble

SourceCheck est une plateforme de vérification technique de vidéos accessible par URL. La V1 fonctionne exclusivement par URL (YouTube, TikTok, Instagram, Facebook), sans upload manuel.

### Principes directeurs

1. **Honnêteté technique** : ne jamais prétendre analyser ce qui n'est pas accessible. Distinguer clairement « authentique », « véridique », « provenance », « similarité » et « indices de génération IA ».
2. **Modularité** : chaque moteur d'analyse est indépendant, testable et remplaçable.
3. **Économie** : pas de GPU permanent, traitements lourds externalisés à la demande.
4. **Respect des CGU** : pas de contournement de DRM, CAPTCHA, authentification ou restrictions.

---

## 2. Stack technique

| Couche | Technologie | Justification |
|---|---|---|
| Frontend | Next.js 14 + TypeScript + Tailwind CSS | SSR pour SEO, écosystème mature |
| Backend | NestJS + Node.js | Structure modulaire, validation, OpenAPI |
| Workers IA | Python 3.11 + FastAPI + FFmpeg | Écosystème IA/ML riche |
| Base de données | PostgreSQL 16 | Relationnel, contraintes, transactions |
| Cache/Queue | Redis + BullMQ | File d'attente, cache, rate limiting |
| Reverse proxy | Nginx | Déjà présent sur le VPS |
| Conteneurisation | Docker + Docker Compose | Reproductibilité |
| Routage IA | LiteLLM (à évaluer) | Multi-fournisseurs, fallbacks |

---

## 3. Architecture des composants

```
┌─────────────────────────────────────────────────────────────┐
│                        Utilisateur                          │
│                    (navigateur web)                         │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTPS
┌──────────────────────────▼──────────────────────────────────┐
│                     Nginx (reverse proxy)                   │
│              routage / → frontend, /api → backend           │
└───────────────┬──────────────────────────┬──────────────────┘
                │                          │
┌───────────────▼──────────────┐  ┌────────▼──────────────────┐
│   Frontend (Next.js)         │  │   Backend (NestJS)        │
│   - Landing / SEO            │  │   - API REST              │
│   - Dashboard                │  │   - Auth / RBAC           │
│   - Rapport / Certificat     │  │   - Validation URL        │
│   - Historique               │  │   - Orchestration jobs    │
└──────────────────────────────┘  └────────┬──────────────────┘
                                           │
                    ┌──────────────────────┼──────────────────────┐
                    │                      │                      │
          ┌─────────▼─────────┐  ┌─────────▼─────────┐  ┌─────────▼─────────┐
          │   PostgreSQL      │  │   Redis + BullMQ  │  │   Workers IA      │
          │   (données)       │  │   (queue/cache)   │  │   (Python/FastAPI)│
          └───────────────────┘  └───────────────────┘  └─────────┬─────────┘
                                                                  │
                                          ┌───────────────────────┼───────────────┐
                                          │                       │               │
                                   ┌──────▼──────┐        ┌───────▼──────┐  ┌─────▼─────┐
                                   │ Moteur vidéo│        │ Moteur audio │  │ Moteur    │
                                   │ (FFmpeg/    │        │ (Librosa/    │  │ voix      │
                                   │  OpenCV)    │        │  spectral)   │  │ (prosodie)│
                                   └─────────────┘        └──────────────┘  └───────────┘
                                          │
                                   ┌──────▼──────────────┐
                                   │ Moteur provenance   │
                                   │ (recherche sources) │
                                   └─────────────────────┘
                                          │
                                   ┌──────▼──────────────┐
                                   │ Moteur contexte     │
                                   │ (métadonnées/dates) │
                                   └─────────────────────┘
```

---

## 4. Flux d'analyse

1. **Soumission** : l'utilisateur colle une URL.
2. **Validation/normalisation** : le backend valide le format, normalise l'URL, identifie la plateforme.
3. **Vérification d'accessibilité** : le connecteur vérifie si le média est accessible via les API autorisées.
4. **Extraction des métadonnées autorisées** : titre, description, date, auteur, durée, etc.
5. **Création du job** : un `AnalysisJob` est créé et poussé dans BullMQ.
6. **Exécution des moteurs** : les workers exécutent les moteurs disponibles (vidéo, audio, voix, provenance, contexte).
7. **Agrégation** : les résultats sont consolidés avec niveau de confiance, méthode, limites.
8. **Rapport** : génération du rapport détaillé et du certificat technique.
9. **Historique** : enregistrement dans l'historique utilisateur.

### Cas d'accès limité

Si le média n'est pas accessible (DRM, restrictions, etc.) :
- Aucun résultat inventé.
- Analyse limitée aux métadonnées/provenance accessibles.
- Statut `analysis_access_limited` explicite.

---

## 5. Schéma de base de données (entités principales)

| Entité | Rôle |
|---|---|
| Users | Comptes utilisateurs |
| Roles / Permissions | Contrôle d'accès RBAC |
| Videos | Vidéos analysées (métadonnées) |
| VideoSources | Sources/plateformes d'une vidéo |
| AnalysisJobs | Tâches d'analyse (file d'attente) |
| AnalysisResults | Résultats par moteur |
| AnalysisEngines | Moteurs disponibles |
| ModelVersions | Versions des modèles IA |
| Certificates | Certificats techniques |
| Reports | Rapports détaillés |
| Disputes | Contestations de résultats |
| AuditLogs | Journal d'audit |
| UsageMetrics | Métriques d'usage |
| SystemSettings | Configuration système |

Le schéma SQL détaillé sera produit en Phase 6.

---

## 6. Routage IA

Voir `docs/AI_ROUTING_ARCHITECTURE.md` (Phase 5).

Principes :
- LiteLLM comme routeur central (à évaluer).
- Profils de routage par type de tâche.
- Fallbacks, timeouts, retries, limites de consommation.
- Persistance des évaluations et coûts.

---

## 7. Sécurité

Voir `docs/SECURITY_AND_PRIVACY.md` (Phase 14).

Points critiques :
- **SSRF** : les URLs soumises ne doivent jamais accéder aux services internes.
- Validation stricte des URLs (schéma, hôte, IP privées bloquées).
- Rate limiting, isolation des workers, gestion des secrets.

---

## 8. Déploiement

Voir `docs/DEPLOYMENT.md` (Phase 16).

Contrainte majeure : le VPS actuel (1 vCPU, 1.9 Go RAM, disque 92 %) ne peut pas accueillir la stack complète sans intervention. Le développement se fait en local, le déploiement sera adapté.

---

## 9. Décisions techniques

Voir `docs/DECISIONS.md`.