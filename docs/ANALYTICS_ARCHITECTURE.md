# ANALYTICS ARCHITECTURE — SourceCheck

Date : 22/12/2026
Statut : Phase 13

---

## 1. Solution choisie

**Umami** (auto-hébergé) est déjà déployé sur le VPS (conteneurs `physio-umami` + `physio-umami-db`). SourceCheck utilisera Umami comme solution principale, respectueuse du RGPD et sans cookies tiers.

Alternative évaluée : Plausible (rejetée pour l'instant, Umami étant déjà présent et maîtrisé).

Google Search Console et Bing Webmaster Tools seront connectés pour le suivi SEO.

---

## 2. Événements à instrumenter

| Événement | Description |
|---|---|
| `page_view` | Consultation de page |
| `sign_up` | Inscription utilisateur |
| `login` | Connexion utilisateur |
| `analysis_started` | Analyse lancée |
| `analysis_completed` | Analyse terminée |
| `analysis_failed` | Analyse échouée |
| `analysis_access_limited` | Analyse limitée (accès au média impossible) |
| `report_viewed` | Rapport consulté |
| `certificate_generated` | Certificat généré |
| `certificate_shared` | Certificat partagé |
| `subscription_started` | Abonnement (si commercialisé) |

---

## 3. Règles de confidentialité (RGPD)

- Ne jamais transmettre d'URLs privées de vidéos.
- Ne jamais transmettre de contenus confidentiels ou de données personnelles dans l'analytics sans base légale appropriée.
- Consentement pour les cookies non essentiels.
- Durées de conservation documentées.
- Éviter les trackers inutiles.

---

## 4. Tableau de bord à suivre

### Acquisition
- Visiteurs, sessions, sources de trafic, organique, direct, réseaux sociaux, référents, campagnes UTM.

### Comportement
- Pages consultées, pages d'entrée/sortie, temps d'engagement, parcours, taux de rebond.

### Conversion
- Inscriptions, analyses lancées/terminées, utilisateurs actifs, taux de conversion, abandons, retours.

### Performance produit
- Temps moyen d'analyse, taux d'échec, erreurs par plateforme, analyses impossibles, coût moyen par analyse, consommation des modèles IA, charge des workers.

---

## 5. Suivi SEO

- Google Search Console : impressions, clics, CTR, position moyenne, requêtes, pages performantes, problèmes d'indexation.
- Bing Webmaster Tools : même suivi.
- Rapports périodiques documentés.

---

## 6. Blocages

Aucune clé analytics n'est disponible dans l'environnement. L'intégration réelle nécessite la fourniture des identifiants Umami/Google Search Console.