# ÉVALUATION VPS — Migration Ubuntu et compatibilité

Date : 23/12/2026

## État actuel du VPS Infomaniak

| Ressource | Valeur | Évaluation |
|---|---|---|
| OS | Ubuntu 23.04 (lunar) | ⚠️ **EOL depuis janvier 2024** — plus de mises à jour de sécurité |
| Kernel | 6.2.0-39-generic | Ancien, lié à 23.04 |
| CPU | 4 cœurs | ✅ Suffisant pour la stack SourceCheck |
| RAM | 3,8 Gio (3,4 utilisés, 476 Mio disponibles) | ⚠️ Limite — 9 conteneurs Docker actifs |
| Disque | 78 Go, 63 Go libres (20%) | ✅ Confortable après suppression d'OpenClaw |
| Docker | 24.0.5 | ✅ Compatible |
| Docker Compose | v2.24.5 | ✅ Compatible |

## Services en production sur le VPS

1. `physio-nginx` — reverse proxy (ports 80/443)
2. `physio-site-container` — site vitrine physio
3. `physio-umami` + `physio-umami-db` — analytics Umami
4. `havana-stones` — site e-commerce
5. `sourcecheck-postgres-1` — base de données SourceCheck (healthy)
6. `sourcecheck-redis-1` — file d'attente (healthy)
7. `sourcecheck-backend-1` — API NestJS
8. `sourcecheck-workers-1` — moteurs Python
9. `sourcecheck-frontend-1` — Next.js

## Migration Ubuntu 23.04 → 24.04 LTS

### Recommandation : **OUI, mais pas maintenant**

**Pourquoi migrer :**
- Ubuntu 23.04 est EOL : aucune correction de sécurité du système depuis janvier 2024.
- Ubuntu 24.04 LTS est supporté jusqu'en avril 2029.
- Le kernel 6.8 apporte de meilleures performances Docker.

**Pourquoi attendre :**
- Une mise à niveau OS (`do-release-upgrade`) redémarre tous les services et peut casser Docker, Nginx ou les conteneurs existants.
- 5 services de production tournent sur ce VPS (physio, havana, umami, sourcecheck).
- La RAM disponible (476 Mio) rend la migration risquée : le processus de mise à niveau peut manquer de mémoire.

### Procédure recommandée (à exécuter avec autorisation explicite) :

1. **Sauvegarder toutes les bases** :
   ```bash
   docker exec sourcecheck-postgres-1 pg_dump -U sourcecheck sourcecheck > ~/backup_sourcecheck.sql
   docker exec physio-umami-db pg_dump -U umami umami > ~/backup_umami.sql
   ```
2. **Snapshot VPS** via la console Infomaniak (si disponible).
3. **Libérer de la RAM** : arrêter temporairement `havana-stones` et `sourcecheck-*` (garder nginx + physio).
4. **Migrer** : `sudo do-release-upgrade` (23.04 → 24.04 nécessite le chemin 23.04 → 23.10 → 24.04, ou réinstallation).
   - ⚠️ Le chemin 23.10 est aussi EOL ; Infomaniak recommande généralement une **réinstallation propre** du VPS en 24.04.
5. **Réinstaller Docker** : `sudo apt install docker-ce docker-compose-plugin`.
6. **Restaurer les services** un par un, en vérifiant chaque health check.

### Alternative pragmatique (recommandée en V1) :
- **Isoler les applications dans Docker** (déjà fait) : les conteneurs sont moins exposés aux vulnérabilités de l'hôte.
- **Planifier la migration** lors d'une fenêtre de maintenance avec snapshot préalable.
- **Considérer un second VPS** pour séparer SourceCheck des autres services si le budget le permet.

## Compatibilité Docker vérifiée

| Composant | Version requise | Version VPS | Compatible |
|---|---|---|---|
| Docker Engine | ≥ 20.10 | 24.0.5 | ✅ |
| Docker Compose | ≥ 2.20 | 2.24.5 | ✅ |
| PostgreSQL 16 (conteneur) | Docker ≥ 20.10 | ✅ | ✅ |
| Redis 7 (conteneur) | Docker ≥ 20.10 | ✅ | ✅ |
| Node 20 (conteneur) | Docker ≥ 20.10 | ✅ | ✅ |
| Python 3.11 (conteneur) | Docker ≥ 20.10 | ✅ | ✅ |

## Conclusion

- **Aucune opération destructive effectuée** sans autorisation.
- La stack SourceCheck est **compatible avec le VPS actuel**.
- La **migration Ubuntu 24.04 LTS est recommandée** mais doit être planifiée avec snapshot et fenêtre de maintenance — elle nécessite une **autorisation explicite** car elle impacte 5 services de production.