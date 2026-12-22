"""Tests des moteurs d'analyse."""
import asyncio

from app.models import AnalysisRequest
from app.orchestrator import run_analysis


def test_run_analysis_returns_results():
    request = AnalysisRequest(
        job_id="test-job",
        video_id="test-video",
        url="https://www.youtube.com/watch?v=abc123",
        platform="youtube",
        engines=["context", "provenance"],
    )
    results = asyncio.run(run_analysis(request))
    assert len(results) == 2
    engines = {r.engine for r in results}
    assert engines == {"context", "provenance"}


def test_video_engine_not_accessible():
    request = AnalysisRequest(
        job_id="test-job",
        video_id="test-video",
        url="https://www.youtube.com/watch?v=abc123",
        platform="youtube",
        engines=["video"],
    )
    results = asyncio.run(run_analysis(request))
    assert len(results) == 1
    assert results[0].engine == "video"
    assert results[0].status == "not_accessible"
    assert results[0].confidence is None


def test_unknown_engine_skipped():
    request = AnalysisRequest(
        job_id="test-job",
        video_id="test-video",
        url="https://example.com/video",
        engines=["unknown_engine"],
    )
    results = asyncio.run(run_analysis(request))
    assert len(results) == 0