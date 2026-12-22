---
name: sourcecheck-devops
description: Docker, VPS, déploiement, sauvegardes et monitoring pour SourceCheck. À charger pour tout travail d'infrastructure ou de déploiement.
---

# SourceCheck DevOps

## Environnement

- Développement : Mac local (Docker 28, Docker Compose v2.34).
- Production : VPS Infomaniak `83.228.219.249` (alias SSH `physio-vps-physio`, clé `~/.ssh/id_ed25519_physio`).

## Contraintes VPS (critiques)

- 1 vCPU AMD EPYC-Genoa.
- 1.9 Go RAM.
- Disque 20 Go — **92 % utilisé**.
- Ubuntu 23.04 (EOL).
- Docker 24.0.5, `docker-compose` standalone v2.24.5 (pas de plugin `docker compose`).
- UFW actif (22, 80, 443 ouverts).

## Règles de déploiement

- Ne jamais écraser une base de production.
- Avant migration : vérifier sauvegarde → restauration → migrer → vérifier services → fonctionnalités → logs.
- Déploiement reproductible (Docker Compose).
- Procédure de rollback documentée.
- Health checks sur tous les services.

## Sauvegardes

- Inclure les volumes Docker.
- Chiffrer les sauvegardes sensibles.
- Tester la restauration.

## Monitoring

- Mettre en place un monitoring léger (Netdata ou exporter Prometheus).
- Alertes sur disque, RAM, CPU.

## Sécurité infra

- Secrets via variables d'environnement.
- Pas de ports inutiles exposés.
- Reverse proxy Nginx + HTTPS (Let's Encrypt).

## Références

- `docs/AUDIT_INITIAL.md`
- `docs/DEPLOYMENT.md` (à créer en Phase 16)