---
name: sourcecheck-architecture
description: Architecture globale de SourceCheck, conventions, dépendances et décisions techniques. À charger pour toute décision d'architecture, ajout de composant ou refactoring structurel.
---

# SourceCheck Architecture

## Vue d'ensemble

SourceCheck est une plateforme de vérification technique de vidéos par URL. Monorepo dans `sourcecheck/`.

## Structure du monorepo

```
sourcecheck/
├── apps/
│   ├── frontend/     # Next.js 14 + TypeScript + Tailwind
│   ├── backend/      # NestJS + Node.js + API REST
│   └── workers/      # Python + FastAPI + FFmpeg
├── packages/         # Code partagé (types, validation)
├── docs/             # Documentation
├── .cline/           # Skills et règles
├── .clinerules/      # Règles permanentes
└── docker-compose.yml
```

## Stack technique

| Couche | Technologie |
|---|---|
| Frontend | Next.js 14 (App Router) + TypeScript + Tailwind CSS |
| Backend | NestJS + Node.js |
| Workers IA | Python 3.11 + FastAPI + FFmpeg + OpenCV + Librosa |
| Données | PostgreSQL 16 + Redis + BullMQ |
| Reverse proxy | Nginx |
| Routage IA | LiteLLM (à évaluer) |

## Conventions

- TypeScript strict partout.
- API REST documentée avec OpenAPI.
- Chaque moteur d'analyse est un module indépendant.
- Les décisions sont enregistrées dans `docs/DECISIONS.md`.

## Décisions clés

- Pas de Kubernetes en V1 (Docker Compose uniquement).
- Pas de GPU permanent.
- V1 exclusivement par URL (YouTube, TikTok, Instagram, Facebook).
- Pas de reconnaissance faciale nominative ni biométrie.

## Références

- `docs/ARCHITECTURE.md`
- `docs/DECISIONS.md`
- `docs/RISKS.md`