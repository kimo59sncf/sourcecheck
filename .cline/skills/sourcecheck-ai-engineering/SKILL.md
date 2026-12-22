---
name: sourcecheck-ai-engineering
description: Analyse multimodale, modèles IA, détection et évaluation pour SourceCheck. À charger pour tout travail sur les modèles d'analyse et leur évaluation.
---

# SourceCheck AI Engineering

## Principes

- Chaque moteur d'analyse est indépendant, testable et remplaçable.
- Tous les résultats contiennent : méthode, sources, niveau de confiance justifié, limites, date, version du modèle, traçabilité.
- L'absence d'indice IA n'est pas une preuve d'absence d'IA.

## Moteurs d'analyse

### Moteur vidéo
- Analyse des images, détection d'anomalies, transitions, indices de génération, indices d'altération.

### Moteur audio
- Analyse spectrale, anomalies acoustiques, indices de synthèse, détection de modifications, métadonnées audio.

### Moteur voix
- Indices de voix synthétique, anomalies de prosodie, artefacts.
- Ne jamais identifier nominativement une personne à partir de sa voix.

### Moteur provenance
- Recherche de sources, comparaison de versions, similarités temporelles, historique de republication.

### Moteur contexte
- Analyse des descriptions, comparaison de dates, incohérences, éléments manquants.

## Évaluation des modèles

- Mesurer latence, disponibilité, coût, qualité.
- Conserver les résultats d'évaluation.
- Ne pas modifier les routes de production sans évaluation préalable.

## Contraintes

- Pas de GPU permanent.
- Traitements lourds externalisés à la demande.
- Limites de taille et de durée.