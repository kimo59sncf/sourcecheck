"""Moteur d'analyse de base."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Any

from ..models import AnalysisRequest, EngineResult


class BaseEngine(ABC):
    """Classe de base pour tous les moteurs d'analyse.

    Chaque moteur est indépendant, testable et remplaçable.
    """

    name: str = "base"
    version: str = "0.1.0"

    @abstractmethod
    async def analyze(self, request: AnalysisRequest) -> EngineResult:
        """Exécute l'analyse et retourne un résultat traçable."""

    def _result(
        self,
        status: str = "completed",
        confidence: float | None = None,
        findings: dict[str, Any] | None = None,
        method: str = "",
        limitations: str = "",
        sources: list[dict[str, Any]] | None = None,
        error_message: str | None = None,
    ) -> EngineResult:
        return EngineResult(
            engine=self.name,
            status=status,
            confidence=confidence,
            findings=findings or {},
            method=method,
            limitations=limitations,
            sources=sources or [],
            model_version=self.version,
            error_message=error_message,
        )