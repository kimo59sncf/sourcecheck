"""Modèles de données partagés pour les moteurs d'analyse."""
from __future__ import annotations

from datetime import datetime, timezone
from typing import Any, Optional

from pydantic import BaseModel, Field


class EngineResult(BaseModel):
    """Résultat d'un moteur d'analyse.

    Chaque résultat contient obligatoirement : méthode, sources, niveau de
    confiance justifié, limites, date, version du modèle, traçabilité.
    """

    engine: str
    status: str = "completed"  # completed, failed, skipped, not_accessible
    confidence: Optional[float] = Field(default=None, ge=0.0, le=1.0)
    findings: dict[str, Any] = Field(default_factory=dict)
    method: str = ""
    limitations: str = ""
    sources: list[dict[str, Any]] = Field(default_factory=list)
    model_version: str = "0.1.0"
    error_message: Optional[str] = None
    duration_ms: Optional[int] = None
    analyzed_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class AnalysisRequest(BaseModel):
    """Requête d'analyse reçue par le worker."""

    job_id: str
    video_id: str
    url: str
    platform: Optional[str] = None
    engines: Optional[list[str]] = None