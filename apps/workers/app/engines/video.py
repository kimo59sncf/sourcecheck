"""Moteur d'analyse vidéo.

Analyse les images, transitions et anomalies lorsque le média est accessible.
En V1, ce moteur vérifie l'accessibilité du média et retourne un statut
`not_accessible` si les octets ne sont pas disponibles, sans inventer de résultat.
"""
from __future__ import annotations

from ..models import AnalysisRequest, EngineResult
from .base import BaseEngine


class VideoEngine(BaseEngine):
    name = "video"
    version = "0.1.0"

    async def analyze(self, request: AnalysisRequest) -> EngineResult:
        limitations = (
            "L'analyse des images nécessite l'accès aux octets du média. "
            "Si le média n'est pas accessible (DRM, restrictions, CGU), "
            "aucune analyse d'image n'est effectuée et aucun résultat n'est inventé."
        )

        # En V1, l'extraction des octets vidéo est déléguée à yt-dlp
        # uniquement pour les plateformes et contenus autorisés. Ce moteur
        # signale explicitement l'absence d'accès plutôt que de simuler.
        return self._result(
            status="not_accessible",
            confidence=None,
            findings={
                "media_accessible": False,
                "reason": (
                    "L'extraction des octets vidéo n'est pas disponible en V1 "
                    "sans API autorisée. Aucune analyse d'image n'a été effectuée."
                ),
            },
            method=(
                "Analyse d'images (FFmpeg/OpenCV) — non exécutée faute d'accès "
                "autorisé au média."
            ),
            limitations=limitations,
            sources=[],
        )