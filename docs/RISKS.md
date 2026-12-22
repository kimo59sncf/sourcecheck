# ANALYSE DES RISQUES — SourceCheck

Date : 22/12/2026
Statut : Phase 2

---

## 1. Risques techniques

| # | Risque | Probabilité | Impact | Mitigation |
|---|---|---|---|---|
| R1 | VPS saturé (disque 92 %, RAM 1.9 Go) | Élevée | Déploiement impossible sans intervention | Développement local, stack adaptée, libération disque |
| R2 | Ubuntu 23.04 EOL | Élevée | Vulnérabilités non corrigées | Migration 24.04 LTS (autorisation requise) |
| R3 | Analyse vidéo/audio trop lourde pour 1 vCPU | Élevée | Timeouts, échecs | Externalisation à la demande, limites de durée/taille |
| R4 | Média inaccessible (DRM, restrictions) | Élevée | Analyse limitée | Honnêteté technique, statut `access_limited` |
| R5 | SSRF via URLs soumises | Moyenne | Accès réseau interne | Validation stricte, blocage IP privées |
| R6 | Dépendance à ClinePass (arrêt 15/01/2027) | Élevée | Perte du fournisseur principal | Routage IA multi-fournisseurs (LiteLLM) |
| R7 | Modèles gratuits non permanents | Élevée | Quotas/performances variables | Fallbacks, évaluation continue |
| R8 | Faux positifs/négatifs des détecteurs IA | Élevée | Crédibilité | Niveaux de confiance, limites explicites |

---

## 2. Risques éthiques et juridiques

| # | Risque | Mitigation |
|---|---|---|
| R9 | Présenter un certificat comme garantie de vérité | Distinguer authenticité technique / véracité / provenance |
| R10 | Reconnaissance faciale nominative | Interdite par conception |
| R11 | Violation des CGU des plateformes | Respect des API autorisées, pas de contournement |
| R12 | Non-conformité RGPD | Minimisation, consentement, droit à l'effacement |
| R13 | Fuite de données personnelles dans l'analytics | Ne jamais transmettre URLs privées/contenus confidentiels |

---

## 3. Risques opérationnels

| # | Risque | Mitigation |
|---|---|---|
| R14 | Pas de monitoring | Mettre en place un monitoring léger |
| R15 | Sauvegardes incomplètes | Inclure volumes Docker, chiffrer |
| R16 | Pas de rollback | Procédure de rollback documentée |
| R17 | Secrets exposés dans Git | `.gitignore`, variables d'environnement |

---

## 4. Registre des risques critiques

Les risques R1 (VPS saturé) et R2 (Ubuntu EOL) nécessitent une **autorisation explicite** avant toute opération sur le VPS de production. Aucune modification des services existants ne sera effectuée sans évaluation préalable.