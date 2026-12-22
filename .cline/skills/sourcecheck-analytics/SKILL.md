---
name: sourcecheck-analytics
description: Acquisition, mesure du trafic, conversions et tableaux de bord pour SourceCheck. À charger pour tout travail d'analytics ou de mesure.
---

# SourceCheck Analytics

## Solution

- Privilégier une solution auto-hébergée respectueuse du RGPD.
- Umami (déjà présent sur le VPS) ou Plausible (à comparer).
- Google Search Console + Bing Webmaster Tools pour le SEO.

## Événements à instrumenter

- `page_view`
- `sign_up`
- `login`
- `analysis_started`
- `analysis_completed`
- `analysis_failed`
- `analysis_access_limited`
- `report_viewed`
- `certificate_generated`
- `certificate_shared`
- `subscription_started` (si abonnement)

## Tableau de bord

### Acquisition
- Visiteurs, sessions, sources de trafic, organique, direct, réseaux sociaux, référents, campagnes UTM.

### Comportement
- Pages consultées, entrée/sortie, engagement, parcours, rebond.

### Conversion
- Inscriptions, analyses lancées/terminées, utilisateurs actifs, taux de conversion, abandons, retours.

### Performance produit
- Temps moyen d'analyse, taux d'échec, erreurs par plateforme, analyses impossibles, coût moyen, consommation IA, charge workers.

## RGPD

- Ne jamais transmettre URLs privées, contenus confidentiels ou données personnelles à l'analytics sans base légale.
- Consentement pour cookies non essentiels.
- Durées de conservation documentées.
- Éviter les trackers inutiles.