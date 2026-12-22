---
name: sourcecheck-cost-optimization
description: Gestion des coûts des modèles IA, calculs et infrastructure pour SourceCheck. À charger pour tout travail d'optimisation des coûts.
---

# SourceCheck Cost Optimization

## Objectif

Construire une plateforme économiquement viable.

## Principes

- Pas de GPU permanent en V1.
- Utiliser des ressources externes à la demande.
- Ne souscrire à aucun service payant sans autorisation explicite.

## Mécanismes

- File d'attente (BullMQ).
- Limites par utilisateur.
- Limites de taille et de durée.
- Quotas.
- Cache.
- Réutilisation des analyses lorsque légalement et techniquement possible.
- Optimisation des appels IA.
- Détection des tâches coûteuses.
- Suivi du coût par analyse.
- Limites de consommation.
- Alertes.

## Routage IA économique

- Ne pas utiliser systématiquement le modèle le plus coûteux.
- Profils de routage par type de tâche.
- Fallbacks vers des modèles moins coûteux.
- Comparer les fournisseurs avant intégration.

## Suivi

- Coût estimé par analyse.
- Consommation des modèles IA.
- Historique des coûts.