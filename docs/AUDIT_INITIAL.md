# AUDIT INITIAL — SourceCheck

Date : 22/12/2026
Auteur : Équipe autonome SourceCheck
Statut : Phase 1 terminée

---

## 1. Audit du dépôt local

### 1.1 Environnement de développement (Mac local)

| Élément | Valeur |
|---|---|
| OS | macOS Monterey |
| Shell | /bin/zsh |
| Node.js | v20.17.0 |
| npm | 10.8.2 |
| Python | 3.14.2 |
| Docker | 28.0.4 |
| Docker Compose | v2.34.0-desktop.1 |
| FFmpeg | 7.0.2 |
| Git | présent |

### 1.2 Répertoire de travail

`/Users/kimo/Documents/App` contient plusieurs projets existants, **aucun n'est lié à SourceCheck** :

- `BotBlogIa/` — scraper/indexer Python
- `InvoicePilot/` — application de facturation (React/Vite + Express)
- `havana/`, `havana-stones/` — site vitrine
- `site-vitrine-physio-astro/` — site vitrine Astro
- `trad/`, `trad copie/` — application de traduction
- `TradAletr/` — application de trading (Python)
- `gestion-objectifs-ia.zip/` — app web statique

**Conclusion :** SourceCheck est un projet neuf. Aucun code existant à préserver. Le dépôt Git n'existe pas encore à la racine ; il sera initialisé dans `sourcecheck/`.

### 1.3 Décision

Créer le projet dans un répertoire dédié : `/Users/kimo/Documents/App/sourcecheck/`.

---

## 2. Audit du VPS Infomaniak

### 2.1 Accès

- Hôte : `83.228.219.249` (alias SSH `physio-vps-physio`)
- Utilisateur : `ubuntu`
- Clé fonctionnelle : `~/.ssh/id_ed25519_physio`
- Clés `id_ed25519` et `id_rsa` : **refusées** (publickey)

### 2.2 Ressources matérielles

| Élément | Valeur | Évaluation |
|---|---|---|
| CPU | 1 vCPU AMD EPYC-Genoa | Très limité |
| RAM | 1.9 Go (916 Mo disponibles) | Très limité |
| Disque | 20 Go — **92 % utilisé (1.6 Go libres)** | **Critique** |
| Swap | 2.0 Go | OK |
| GPU | Aucun | Conforme à l'hypothèse |

### 2.3 Système d'exploitation

- **Ubuntu 23.04 (Lunar Lobster)** — **fin de vie depuis janvier 2024**.
- Risque : plus de mises à jour de sécurité. Une migration vers Ubuntu 24.04 LTS est recommandée (opération à risque, nécessite autorisation).

### 2.4 Docker

- Docker 24.0.5
- `docker compose` (plugin) : **absent**
- `docker-compose` (standalone) : v2.24.5 — **présent**

### 2.5 Services actifs (conteneurs)

| Conteneur | Image | Rôle |
|---|---|---|
| physio-nginx | nginx:alpine | Reverse proxy (80/443) |
| physio-umami | umami:postgresql-latest | Analytics |
| physio-umami-db | postgres:16-alpine | BDD Umami |
| physio-site-container | physio-site-physiotherapie-site | Site physio |
| havana-stones | havana-stones-web | Site havana |
| openclaw-gateway-1 | openclaw:latest | Gateway IA (127.0.0.1:18789) |

### 2.6 Images Docker (consommation disque)

**Consommation totale de `/var/lib/docker` : 14 Go** (sur 18 Go utilisés au total).


| Image | Taille |
|---|---|
| openclaw/openclaw | **4.66 Go** |
| umami | 918 Mo |
| physio-site | 446 Mo |
| postgres:16-alpine | 294 Mo |
| havana-stones-web | 170 Mo |
| nginx:alpine | 61.9 Mo |

**L'image OpenClaw (4.66 Go) est la principale cause de saturation du disque.**

### 2.7 Réseau et pare-feu

- UFW actif.
- Ports ouverts : 22, 80, 443.
- Ports 8080 et 4327 : DENY (accès via reverse proxy uniquement).
- Ports internes : 3000 (PM2), 18789 (OpenClaw), 5432 (Postgres Umami).

### 2.8 Reverse proxy et SSL

- Nginx (conteneur `physio-nginx`) route vers les services.
- Certificats Let's Encrypt : `havana-stone.com`, `physiokbnyon.ch`.
- Sites activés : `havana-stone.com`, `physiokbnyon.ch`.

### 2.9 Sauvegardes

- Cron utilisateur : `0 2 * * * /home/ubuntu/backup.sh` (dupliqué 4 fois).
- `backup.sh` sauvegarde uniquement `/home/ubuntu/physio-site` vers `/backup/site`, rétention 7 jours.
- **Aucune sauvegarde des volumes Docker (Postgres Umami, etc.).**
- **Aucune sauvegarde chiffrée.**

### 2.10 Monitoring

- **Aucun** outil de monitoring (pas de Grafana/Prometheus/Netdata).
- Pas d'alertes.

### 2.11 Performances

- Charge actuelle faible (load average 0.07).
- RAM déjà à ~1 Go utilisée sur 1.9 Go.

---

## 3. Problèmes identifiés

| # | Problème | Sévérité | Impact |
|---|---|---|---|
| 1 | Disque à 92 % (1.6 Go libres) | Critique | Impossible de déployer SourceCheck sans libérer de l'espace |
| 2 | Ubuntu 23.04 EOL | Élevée | Vulnérabilités non corrigées |
| 3 | RAM 1.9 Go | Élevée | Contraint fortement PostgreSQL + Redis + workers |
| 4 | 1 vCPU | Élevée | Analyse vidéo/audio lourde impossible en local |
| 5 | Pas de monitoring | Moyenne | Pas de détection d'incident |
| 6 | Sauvegardes incomplètes | Élevée | Perte de données possible |
| 7 | Cron dupliqué (4×) | Faible | Sauvegardes redondantes |
| 8 | Image OpenClaw 4.66 Go | Élevée | Saturation disque |

---

## 4. Risques

1. **Déploiement sur le VPS actuel** : le disque et la RAM sont insuffisants pour une stack complète (PostgreSQL + Redis + NestJS + Next.js + workers Python + FFmpeg). Un déploiement direct risquerait de faire tomber les services existants.
2. **Analyse vidéo/audio** : nécessite des ressources CPU/RAM importantes. Sur 1 vCPU / 1.9 Go, l'analyse locale est irréaliste. Il faut externaliser les traitements lourds (API à la demande) ou limiter fortement le périmètre.
3. **Ubuntu EOL** : toute opération système comporte un risque accru.

---

## 5. Améliorations recommandées

1. **Libérer de l'espace disque** avant tout déploiement (nettoyage Docker, suppression d'images inutilisées, éventuellement réduire OpenClaw).
2. **Migrer vers Ubuntu 24.04 LTS** (opération à risque, nécessite autorisation).
3. **Mettre en place un monitoring léger** (ex. Netdata ou exporter Prometheus minimal).
4. **Compléter les sauvegardes** : inclure les volumes Docker et chiffrer.
5. **Nettoyer le cron** (supprimer les 3 entrées dupliquées).

---

## 6. Plan de réalisation

Le plan complet suit les 18 phases définies dans le cahier des charges :

1. ✅ Audit du dépôt et du VPS (ce document).
2. Documentation de l'architecture et des risques.
3. Création et validation des Skills Cline.
4. Recherche et audit des dépôts GitHub.
5. Infrastructure de routage IA et plan de migration ClinePass.
6. Architecture SourceCheck et schéma de base de données.
7. Backend et API.
8. Moteurs d'analyse.
9. Connecteurs URL et plateformes.
10. Frontend et UX/UI.
11. SEO technique et contenu initial.
12. GEO et documentation publique.
13. Analytics et tableau de bord.
14. Sécurité et RGPD.
15. Tests complets et corrections.
16. Déploiement VPS.
17. Validation en production.
18. Documentation finale.

### Contrainte de déploiement

Le VPS actuel ne peut pas accueillir la stack complète sans intervention préalable (libération disque + éventuellement upgrade). Le développement sera réalisé en local avec Docker, puis le déploiement sera adapté aux ressources réelles. Les traitements vidéo/audio lourds seront externalisés à la demande (pas de GPU permanent).

---

## 7. Décisions techniques préliminaires

| Sujet | Décision |
|---|---|
| Monorepo | `sourcecheck/` avec `apps/` (frontend, backend, workers) |
| Stack frontend | Next.js + TypeScript + Tailwind |
| Stack backend | NestJS + Node.js + API REST |
| Workers IA | Python + FastAPI + FFmpeg |
| Données | PostgreSQL + Redis + BullMQ |
| Routage IA | LiteLLM (à évaluer) + fallbacks |
| Déploiement | Docker Compose, adapté aux ressources VPS |
| Analytics | Umami (déjà présent) ou Plausible (à évaluer) |