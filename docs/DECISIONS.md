# DÉCISIONS TECHNIQUES — SourceCheck

Date : 22/12/2026
Statut : Phase 2

Ce document enregistre les décisions techniques (ADR simplifiés) prises au fil du projet.

---

## D-001 : Monorepo dédié `sourcecheck/`

**Décision** : créer le projet dans un répertoire dédié `/Users/kimo/Documents/App/sourcecheck/`, indépendant des autres projets du répertoire de travail.

**Raison** : SourceCheck est un projet neuf, sans lien avec les projets existants (InvoicePilot, havana, physio, trad, TradAletr).

**Conséquence** : dépôt Git propre, isolation complète.

---

## D-002 : Stack frontend Next.js + TypeScript + Tailwind

**Décision** : Next.js 14 (App Router) + TypeScript + Tailwind CSS.

**Raison** : SSR/SSG pour le SEO, écosystème mature, composants accessibles, responsive.

**Alternative** : Astro (déjà utilisé sur d'autres projets) — écarté car Next.js offre un meilleur support pour une application dynamique avec dashboard et API routes.

---

## D-003 : Stack backend NestJS + Node.js

**Décision** : NestJS pour l'API REST.

**Raison** : structure modulaire, validation des entrées (class-validator), génération OpenAPI, intégration BullMQ/TypeORM/Prisma.

---

## D-004 : Workers IA en Python + FastAPI

**Décision** : les moteurs d'analyse (vidéo, audio, voix) sont en Python (FastAPI), séparés du backend Node.js.

**Raison** : l'écosystème IA/ML (FFmpeg, OpenCV, Librosa, modèles de détection) est en Python. L'isolation permet de scaler indépendamment et de limiter les risques.

---

## D-005 : PostgreSQL + Redis + BullMQ

**Décision** : PostgreSQL 16 pour les données relationnelles, Redis pour le cache/rate limiting, BullMQ pour la file d'attente.

**Raison** : robustesse, contraintes SQL, transactions, migrations. BullMQ s'intègre nativement avec NestJS.

**pgvector** : non retenu en V1 (intérêt non démontré pour le périmètre initial). Réévaluable.

---

## D-006 : Pas de Kubernetes en V1

**Décision** : Docker Compose uniquement.

**Raison** : le VPS est un 1 vCPU / 1.9 Go RAM. Kubernetes serait disproportionné.

---

## D-007 : Pas de GPU permanent

**Décision** : aucun GPU permanent. Les traitements lourds sont externalisés à la demande (API) ou limités.

**Raison** : coût et ressources VPS insuffisantes.

---

## D-008 : Routage IA via LiteLLM (à évaluer)

**Décision** : évaluer LiteLLM comme routeur central multi-fournisseurs avec fallbacks.

**Raison** : indépendance vis-à-vis de ClinePass (arrêt annoncé 15/01/2027), gestion des priorités, timeouts, retries, coûts.

**Statut** : à valider en Phase 5 après tests réels.

---

## D-009 : Analytics — Umami (déjà présent) ou Plausible

**Décision** : privilégier une solution auto-hébergée respectueuse du RGPD. Umami est déjà déployé sur le VPS. Plausible sera comparé.

**Statut** : à trancher en Phase 13.

---

## D-010 : V1 exclusivement par URL

**Décision** : aucun upload manuel en V1. Plateformes : YouTube, TikTok, Instagram, Facebook.

**Raison** : périmètre défini par le cahier des charges.

---

## D-011 : Honnêteté technique des résultats

**Décision** : chaque résultat d'analyse contient méthode, sources, niveau de confiance justifié, limites, date, version du modèle, traçabilité.

**Raison** : exigence éthique et de crédibilité. Ne jamais présenter un certificat comme une garantie de vérité.

---

## D-012 : Déploiement adapté aux ressources VPS

**Décision** : le développement se fait en local. Le déploiement VPS sera adapté (éventuellement stack réduite ou externalisation) car le VPS actuel est saturé (disque 92 %, 1.9 Go RAM).

**Raison** : ne pas faire tomber les services existants.

---

## D-013 : Pas de reconnaissance faciale nominative ni biométrie

**Décision** : interdiction de reconnaissance faciale nominative, base biométrique, certification de personnes, verdict religieux/doctrinal.

**Raison** : exigence éthique du cahier des charges.

---

## D-014 : Sécurité SSRF prioritaire

**Décision** : validation stricte des URLs soumises (schéma, hôte, blocage IP privées/locales, résolution DNS contrôlée) avant toute requête sortante.

**Raison** : risque critique identifié dans le cahier des charges.

---

## Historique des changements

| Date | Décision | Statut |
|---|---|---|
| 22/12/2026 | D-001 à D-014 | Enregistrées |