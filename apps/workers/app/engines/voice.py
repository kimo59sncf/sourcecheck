"""Moteur d'analyse de la voix.

Indices de voix synthétique et anomalies de prosodie lorsque le média est
accessible. Ne procède à aucune identification nominative d'une personne.
"""
from __future__ import annotations

from ..models import AnalysisRequest, EngineResult
from .base import BaseEngine


class VoiceEngine(BaseEngine):
    name = "voice"
    version = "0.1.0"

    async def analyze(self, request: AnalysisRequest) -> EngineResult:
        limitations = (
            "L'analyse de la voix nécessite l'accès à la piste audio. "
            "Aucune identification nominative d'une personne n'est effectuée. "
            "Les modèles de détection de voix synthétique ont des limites connues."
        )

        return self._result(
            status="not_accessible",
            confidence=None,
            findings={
                "voice_accessible": False,
                "reason": (
                    "L'extraction de la piste audio n'est pas disponible en V1 "
                    "sans API autorisée. Aucune analyse de la voix n'a été effectuée."
                ),
            },
            method=(
                "Analyse de prosodie et d'artefacts vocaux — non exécutée faute "
                "d'accès autorisé au média."
            ),
            limitations=limitations,
            sources=[],
        )