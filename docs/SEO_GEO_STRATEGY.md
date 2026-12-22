# STRATÉGIE SEO & GEO — SourceCheck

Date : 22/12/2026
Statut : Phases 11-12

---

## 1. SEO technique (implémenté)

- HTML sémantique (Next.js App Router).
- SSR/SSG : toutes les pages publiques sont pré-rendues en statique.
- Métadonnées dynamiques (title, description) par page.
- Canonical via `metadataBase`.
- Sitemap XML généré (`/sitemap.xml`).
- Robots.txt avec exclusion des pages privées.
- Open Graph et Twitter Cards.
- Structure d'URL propre (`/methodologie`, `/a-propos`, etc.).

### Pages non indexables

Les pages privées (dashboard, historique, rapport, certificat, paramètres) sont exclues via robots.txt et ne seront pas indexées.

---

## 2. Données structurées (à compléter)

Prévu : Organization, WebSite, SoftwareApplication, WebApplication, Article, BreadcrumbList.

Règle : ne jamais inventer d'avis, de notes ou de témoignages. FAQPage uniquement si éligible.

---

## 3. Stratégie éditoriale

Thèmes cibles :
- Comment reconnaître un deepfake ?
- Comment vérifier une vidéo ?
- Comment savoir si une vidéo est générée par IA ?
- Comment retrouver la source originale d'une vidéo ?
- Comment identifier une vidéo manipulée ?
- Différence entre vidéo authentique et information véridique.
- Limites des détecteurs d'IA.
- Vérification des vidéos virales.

Système éditorial : catégories, articles, guides, glossaire, FAQ, liens internes, dates de mise à jour, sources fiables.

Règle : chaque article doit apporter une réelle valeur. Interdiction de générer des centaines de pages artificielles.

---

## 4. SEO international

Architecture prête pour hreflang et URLs localisées. Langues : français, anglais, puis autres.

---

## 5. GEO (Generative Engine Optimization)

### Contenu structuré pour les LLM

Les pages publiques expliquent clairement :
- Ce qu'est SourceCheck.
- À quoi sert la plateforme.
- Comment fonctionne l'analyse.
- Ce qui est réellement vérifié.
- Ce qui ne peut pas être vérifié.
- Les limites des résultats.
- La méthodologie utilisée.

### Autorité et crédibilité

Pages créées : À propos, Méthodologie, Transparence, Sécurité, Confidentialité.

### Accessibilité pour les moteurs IA

- Robots.txt compatible.
- Sitemap accessible.
- Pages publiques lisibles sans JavaScript obligatoire (SSR).
- HTML structuré, métadonnées cohérentes.
- `llms.txt` : complément facultatif à ajouter.

### Suivi GEO

Méthodologie à mettre en place :
- Présence de SourceCheck dans les réponses des LLM.
- Mentions de la marque, citations de pages.
- Exactitude des descriptions.
- Tests périodiques sur des questions représentatives.

Ne pas prétendre accéder aux statistiques internes des plateformes.
Ne pas chercher à manipuler les réponses des LLM.

---

## 6. Prochaines étapes

- Ajouter les données structurées Schema.org (JSON-LD).
- Créer le contenu éditorial initial (articles de fond).
- Ajouter `llms.txt`.
- Mettre en place le suivi GEO périodique.