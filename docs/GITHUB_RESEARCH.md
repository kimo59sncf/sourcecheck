# RECHERCHE ET AUDIT DES DÉPÔTS GITHUB — SourceCheck

Date : 22/12/2026
Statut : Phase 4

Méthode : interrogation de l'API publique GitHub (métadonnées, langages, licences, activité). Aucun dépôt n'a été installé aveuglément.

---

## 1. Synthèse des dépôts audités

| Dépôt | Licence | Stars | Dernière activité | Langage principal | Pertinence |
|---|---|---|---|---|---|
| cline/skills | Apache-2.0 | 51 | 2026-07-21 | — | Référence Skills |
| cline/cline | Apache-2.0 | 72 299 | 2026-12-21 | TypeScript | Contexte agent |
| BerriAI/litellm | NOASSERTION (custom) | 65 522 | 2026-12-22 | Python | **Routeur central** |
| sstpnk/free-ai-model-router | MIT | 1 | 2026-12-22 | Python | Génération config LiteLLM |
| vava-nessa/free-coding-models | NOASSERTION | 3 010 | 2026-12-21 | HTML/JS | Découverte modèles gratuits |
| luandro/free-model-check | MIT | 0 | 2026-12-01 | — | Classement routes gratuites |
| humantonylee/free-router | Apache-2.0 | 416 | 2026-07-15 | TypeScript | Routeur gratuit |
| sjarmak/codeprobe | Apache-2.0 | 11 | 2026-09-09 | Python | Évaluation d'agents |
| relai-ai/agent-eval-loop | Apache-2.0 | 393 | 2026-12-22 | Python | Évaluation d'agents |

---

## 2. Analyse détaillée

### 2.1 cline/skills
- **Existence** : ✅
- **Licence** : Apache-2.0
- **Utilité** : collection de Skills officielles Cline. Sert de **référence de format** pour nos propres Skills (déjà créées en Phase 3).
- **Intégration** : non (référence uniquement).

### 2.2 cline/cline
- **Existence** : ✅
- **Licence** : Apache-2.0
- **Utilité** : l'agent Cline lui-même. Pas à intégrer dans SourceCheck.
- **Intégration** : non.

### 2.3 BerriAI/litellm
- **Existence** : ✅
- **Licence** : NOASSERTION (licence custom, à vérifier avant usage commercial).
- **Activité** : très active (push le jour même).
- **Utilité** : **routeur central multi-fournisseurs** (100+ LLM, format OpenAI, cost tracking, guardrails, load balancing, fallbacks, logging). C'est le candidat principal pour l'infrastructure de routage IA (Phase 5).
- **Langage** : Python (cœur Rust récent).
- **Intégration** : **OUI, à évaluer en Phase 5**. Attention à la licence custom et à la consommation de ressources (le VPS est limité).

### 2.4 sstpnk/free-ai-model-router
- **Existence** : ✅
- **Licence** : MIT
- **Activité** : très récente (push le jour même).
- **Utilité** : ETL quotidien qui découvre, benchmark et classe des modèles IA gratuits, puis génère une **config LiteLLM vérifiée avec fallback automatique**.
- **Intégration** : **potentielle** — complément utile à LiteLLM pour la découverte de modèles gratuits. Projet très jeune (1 star), à surveiller.

### 2.5 vava-nessa/free-coding-models
- **Existence** : ✅
- **Licence** : NOASSERTION (à vérifier).
- **Utilité** : CLI pour trouver, benchmarker et installer 170+ modèles LLM gratuits sur 15+ fournisseurs.
- **Intégration** : **potentielle** comme source de découverte de modèles gratuits. Licence à vérifier.

### 2.6 luandro/free-model-check
- **Existence** : ✅
- **Licence** : MIT
- **Utilité** : classement en direct de routes LLM réellement gratuites et performantes.
- **Intégration** : **non prioritaire** (0 star, très jeune). À surveiller.

### 2.7 humantonylee/free-router
- **Existence** : ✅
- **Licence** : Apache-2.0
- **Utilité** : routeur de modèles IA gratuits, API pour comparer et basculer.
- **Intégration** : **alternative possible** à LiteLLM si LiteLLM s'avère trop lourd. Dernière activité juillet 2026 (moins actif).

### 2.8 sjarmak/codeprobe
- **Existence** : ✅
- **Licence** : Apache-2.0
- **Utilité** : transforme les PR fusionnées d'un dépôt en évaluations d'agents de codage (modèle, outils, retrieval, coût, harness). CLI Python sur PyPI.
- **Intégration** : **outil externe d'évaluation** (pas un plugin natif Cline). Pertinent pour évaluer notre setup d'agent.

### 2.9 relai-ai/agent-eval-loop
- **Existence** : ✅
- **Licence** : Apache-2.0
- **Utilité** : construit des évaluations à partir de traces, code et sessions de codage, puis mesure et améliore le comportement des agents IA.
- **Intégration** : **outil externe d'évaluation** (pas un plugin natif Cline). Pertinent pour l'évaluation continue.

---

## 3. Recommandations

1. **LiteLLM** : candidat principal pour le routage IA (Phase 5). Vérifier la licence custom avant usage en production.
2. **free-ai-model-router** : complément pour la découverte/benchmark de modèles gratuits et la génération de config LiteLLM.
3. **free-coding-models** : source de découverte de modèles gratuits (licence à vérifier).
4. **CodeProbe et RELAI** : outils externes d'évaluation de notre agent, à utiliser ponctuellement, pas en intégration native.
5. **free-router** : alternative de secours à LiteLLM.

## 4. Décisions

- Ne pas installer tous les dépôts.
- Éviter les outils redondants (free-router vs LiteLLM vs free-ai-model-router).
- Priorité : LiteLLM + free-ai-model-router (si compatible).
- CodeProbe/RELAI : usage externe ponctuel.

Voir `docs/AI_ROUTING_ARCHITECTURE.md` (Phase 5) pour l'implémentation.