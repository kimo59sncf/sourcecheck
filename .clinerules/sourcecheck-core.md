# Règles permanentes — SourceCheck

Ces règles sont toujours actives pour le projet SourceCheck.

## Éthique et honnêteté technique

- Ne jamais prétendre analyser un média qui n'est pas accessible (DRM, restrictions, etc.).
- Ne jamais inventer de résultat d'analyse.
- Distinguer systématiquement : authenticité technique, véracité du discours, provenance, similarité, indices de génération IA.
- L'absence d'indice IA n'est pas une preuve d'absence d'IA.
- Ne jamais présenter un certificat comme une garantie de vérité.
- Interdiction de reconnaissance faciale nominative, de base biométrique, de certification de personnes, de verdict religieux ou doctrinal.

## Respect des plateformes

- Ne jamais contourner DRM, CAPTCHA, authentification ou restrictions d'accès.
- Respecter les API autorisées, les droits d'auteur, les CGU et le RGPD.

## Sécurité

- Toute URL soumise par un utilisateur doit être validée et protégée contre le SSRF (blocage des IP privées, locales, métadonnées cloud).
- Ne jamais committer de secrets. Utiliser des variables d'environnement.
- Valider toutes les entrées utilisateur.

## Qualité

- Ne jamais déclarer une fonctionnalité terminée sans test.
- Ne jamais remplacer une fonctionnalité réelle par une simple interface visuelle.
- Documenter les décisions techniques dans `docs/DECISIONS.md`.
- Mettre à jour `docs/PROJECT_STATUS.md` après chaque grande phase.

## Git

- Commits cohérents, sans secrets.
- Ne jamais casser une fonctionnalité existante.

## Coûts

- Ne souscrire à aucun service payant et ne déclencher aucune dépense sans autorisation explicite.
- Privilégier les solutions fiables, maintenues et économiques.