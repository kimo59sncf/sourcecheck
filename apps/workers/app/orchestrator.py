"""Orchestrateur des moteurs d'analyse."""
from __future__ import annotations

from .engines import (
    AudioEngine,
    ContextEngine,
    ProvenanceEngine,
    VideoEngine,
    VoiceEngine,
)
from .models import AnalysisRequest, EngineResult

ENGINE_REGISTRY = {
    "video": VideoEngine,
    "audio": AudioEngine,
    "voice": VoiceEngine,
    "provenance": ProvenanceEngine,
    "context": ContextEngine,
}

DEFAULT_ENGINES = ["context", "provenance", "video", "audio", "voice"]


async def run_analysis(request: AnalysisRequest) -> list[EngineResult]:
    """Exécute les moteurs demandés et retourne leurs résultats."""
    engine_names = request.engines or DEFAULT_ENGINES
    results: list[EngineResult] = []

    for name in engine_names:
        engine_cls = ENGINE_REGISTRY.get(name)
        if engine_cls is None:
            continue
        engine = engine_cls()
        try:
            result = await engine.analyze(request)
        except Exception as exc:  # noqa: BLE001
            result = EngineResult(
                engine=name,
                status="failed",
                error_message=str(exc),
                method="Exécution du moteur",
                limitations="Erreur inattendue lors de l'exécution.",
            )
        results.append(result)

    return results