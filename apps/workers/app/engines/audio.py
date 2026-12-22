"""Moteur d'analyse audio.

Analyse spectrale et anomalies acoustiques lorsque le média est accessible.
En V1, signale explicitement l'absence d'accès sans inventer de résultat.
"""
from __future__ import annotations

from ..models import AnalysisRequest, EngineResult
from .base import BaseEngine


class AudioEngine(BaseEngine):
    name = "audio"
    version = "0.1.0"

    async def analyze(self, request: AnalysisRequest) -> EngineResult:
        limitations = (
            "L'analyse spectrale nécessite l'accès à la piste audio. "
            "Si le média n'est pas accessible, aucune analyse audio n'est effectuée."
        )

        return self._result(
            status="not_accessible",
            confidence=None,
            findings={
                "audio_accessible": False,
                "reason": (
                    "L'extraction de la piste audio n'est pas disponible en V1 "
                    "sans API autorisée. Aucune analyse spectrale n'a été effectuée."
                ),
            },
            method=(
                "Analyse spectrale (Librosa) — non exécutée faute d'accès "
                "autorisé au média."
            ),
            limitations=limitations,
            sources=[],
        )