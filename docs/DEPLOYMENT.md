# DÉPLOIEMENT — SourceCheck

Date : 22/12/2026
Statut : Phase 16 (préparé, pas encore déployé en production)

---

## 1. Contraintes du VPS Infomaniak

Le VPS `83.228.219.249` (alias SSH `physio-vps-physio`) est **actuellement saturé** :

| Ressource | Valeur | État |
|---|---|---|
| CPU | 1 vCPU AMD EPYC-Genoa | Limité |
| RAM | 1.9 Go (916 Mo dispo) | Limité |
| Disque | 20 Go, 92 % utilisé | **Critique** |
| OS | Ubuntu 23.04 (EOL) | Risque |
| Docker | 24.0.5, docker-compose standalone v2.24.5 | OK |
| Reverse proxy | Nginx (port 80/443) | OK |
| UFW | 22, 80, 443 ouverts | OK |

**Aucune modification des services existants n'a été effectuée** (pas d'écrasement de base de production, pas de modification du reverse proxy).

---

## 2. Procédure de déploiement (préparée)

### Étape 1 — Libération d'espace disque (nécessaire, autorisation requise)

Le disque est à 92 %. Avant tout déploiement :
- Nettoyer les images Docker inutilisées.
- Évaluer la réduction ou le déplacement de l'image OpenClaw (4.66 Go).

### Étape 2 — Variables d'environnement

Créer `.env` à partir de `.env.example` avec les valeurs réelles (secrets, clés API, etc.). Aucun secret n'est commité dans Git.

### Étape 3 — Build et déploiement

```bash
docker-compose up -d --build
```

### Étape 4 — Vérification

- Health checks sur tous les services.
- Vérification des logs.
- Vérification des fonctionnalités (soumission URL, validation SSRF, création de job).

### Étape 5 — Reverse proxy Nginx

Ajouter un site Nginx pour `sourcecheck.example.com` (DNS à configurer) pointant vers le frontend (port 3000) et le backend (port 3001), avec certificat SSL Let's Encrypt.

---

## 3. Procédure de rollback

1. Arrêter les nouveaux conteneurs SourceCheck.
2. Restaurer la sauvegarde de la base de données (si migration effectuée).
3. Redémarrer les services existants.
4. Vérifier les logs.

---

## 4. Sauvegardes et restauration

- Sauvegarder le volume PostgreSQL SourceCheck avant toute migration.
- Tester la restauration sur un environnement de recette.
- Chiffrer les sauvegardes contenant des données sensibles.

---

## 5. Blocages (déploiement non effectué)

Le déploiement en production n'a pas été réalisé car :

1. **Disque VPS saturé (92 %)** : impossible d'ajouter les conteneurs SourceCheck sans libération d'espace.
2. **RAM 1.9 Go** : insuffisante pour PostgreSQL + Redis + NestJS + Next.js + workers Python + FFmpeg simultanés.
3. **Aucune clé API fournie** (ClinePass, OpenRouter, etc.) : impossible d'activer le routage IA.
4. **Ubuntu 23.04 EOL** : opération système à risque, nécessite autorisation.

Ces blocages nécessitent une **autorisation explicite** avant toute intervention sur le VPS de production.