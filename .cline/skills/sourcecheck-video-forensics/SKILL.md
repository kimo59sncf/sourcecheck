---
name: sourcecheck-video-forensics
description: Analyse vidéo, audio, métadonnées et provenance pour SourceCheck. À charger pour tout travail sur l'analyse forensique des médias.
---

# SourceCheck Video Forensics

## Périmètre

Analyse technique de vidéos accessibles par URL. Ne jamais contourner DRM, CAPTCHA, authentification ou restrictions.

## Outils

- FFmpeg : extraction de frames, analyse des flux, métadonnées.
- OpenCV : analyse d'images, détection d'anomalies.
- Librosa : analyse audio, spectrogrammes.

## Analyses

### Vidéo
- Résolution, codec, débit, FPS.
- Anomalies de compression, transitions, artefacts.
- Indices de génération (incohérences spatiales/temporelles).

### Audio
- Spectre, fréquences, anomalies acoustiques.
- Indices de synthèse vocale.

### Métadonnées
- Conteneur, date, auteur, durée, géolocalisation (si présente).
- Ne jamais extraire plus que ce qui est autorisé.

### Provenance
- Recherche de sources originales.
- Comparaison de versions, similarités.

## Règles

- Si le média n'est pas accessible : ne pas inventer de résultat, indiquer précisément les éléments accessibles.
- Chaque résultat : méthode, sources, confiance, limites, date, version du modèle.
- Ne jamais identifier nominativement une personne.