"""Moteur de provenance.

Recherche de sources originales et de republications via les métadonnées
accessibles. Ne contourne aucune restriction d'accès.
"""
from __future__ import annotations

from ..models import AnalysisRequest, EngineResult
from .base import BaseEngine


class ProvenanceEngine(BaseEngine):
    name = "provenance"
    version = "0.1.0"

    async def analyze(self, request: AnalysisRequest) -> EngineResult:
        limitations = (
            "La recherche de sources originales repose sur les métadonnées "
            "publiques accessibles. Aucune base de données propriétaire ni "
            "contournement de restriction n'est utilisé."
        )

        findings: dict = {
            "canonical_url": request.url,
            "platform": request.platform,
            "identified_sources": [],
            "republication_hint": None,
        }

        # En V1, la provenance se limite à l'identification de la plateforme
        # et de l'URL canonique. La recherche de similarités avancée sera
        # ajoutée dans une version ultérieure avec des API autorisées.
        if request.platform:
            findings["identified_sources"].append(
                {
                    "type": "submitted",
                    "platform": request.platform,
                    "url": request.url,
                }
            )

        return self._result(
            status="completed",
            confidence=0.3,
            findings=findings,
            method=(
                "Identification de la plateforme et de l'URL canonique. "
                "La recherche de sources similaires nécessite des API autorisées."
            ),
            limitations=limitations,
            sources=[{"type": "submitted", "url": request.url}],
        )