"""API FastAPI des workers SourceCheck."""
from __future__ import annotations

from fastapi import FastAPI

from .models import AnalysisRequest
from .orchestrator import run_analysis

app = FastAPI(
    title="SourceCheck Workers",
    description="Moteurs d'analyse IA de SourceCheck",
    version="0.1.0",
)


@app.get("/health")
async def health() -> dict:
    return {"status": "ok"}


@app.post("/analyze")
async def analyze(request: AnalysisRequest) -> dict:
    results = await run_analysis(request)
    return {
        "job_id": request.job_id,
        "video_id": request.video_id,
        "results": [r.model_dump(mode="json") for r in results],
    }