"""Moteur d'analyse de contexte.

Analyse les métadonnées accessibles (titre, description, dates, auteur)
sans nécessiter l'accès aux octets du média. Détecte les incohérences
et les éléments manquants.
"""
from __future__ import annotations

import re
from datetime import datetime, timezone

import httpx

from ..models import AnalysisRequest, EngineResult
from .base import BaseEngine


class ContextEngine(BaseEngine):
    name = "context"
    version = "0.1.0"

    async def analyze(self, request: AnalysisRequest) -> EngineResult:
        findings: dict = {}
        sources: list[dict] = []
        limitations = (
            "Analyse limitée aux métadonnées accessibles publiquement. "
            "Aucune analyse des octets du média n'est effectuée par ce moteur."
        )

        try:
            async with httpx.AsyncClient(
                timeout=10.0,
                follow_redirects=True,
                headers={"User-Agent": "SourceCheck/0.1 (verification technique)"},
            ) as client:
                resp = await client.get(request.url)
                status = resp.status_code
                html = resp.text

                findings["http_status"] = status
                findings["final_url"] = str(resp.url)
                sources.append(
                    {"type": "page", "url": str(resp.url), "status": status}
                )

                # Extraction basique des métadonnées Open Graph / meta
                title = self._extract_meta(html, "og:title") or self._extract_title(html)
                description = self._extract_meta(html, "og:description") or self._extract_meta(
                    html, "description"
                )
                published = self._extract_meta(html, "article:published_time")

                findings["title"] = title
                findings["description"] = description
                findings["published_time"] = published

                # Détection d'incohérences simples
                inconsistencies = []
                if published:
                    try:
                        pub_date = datetime.fromisoformat(
                            published.replace("Z", "+00:00")
                        )
                        if pub_date > datetime.now(timezone.utc):
                            inconsistencies.append(
                                "La date de publication est dans le futur."
                            )
                    except ValueError:
                        inconsistencies.append(
                            "La date de publication est mal formée."
                        )

                findings["inconsistencies"] = inconsistencies
                findings["missing_elements"] = self._missing_elements(findings)

                confidence = 0.5 if title or description else 0.2

                return self._result(
                    status="completed",
                    confidence=confidence,
                    findings=findings,
                    method=(
                        "Extraction des métadonnées publiques (Open Graph, meta tags) "
                        "et détection d'incohérences de dates."
                    ),
                    limitations=limitations,
                    sources=sources,
                )
        except httpx.HTTPError as exc:
            return self._result(
                status="failed",
                findings=findings,
                method="Extraction des métadonnées publiques.",
                limitations=limitations,
                sources=sources,
                error_message=f"Accès à la page impossible : {exc}",
            )

    @staticmethod
    def _extract_meta(html: str, prop: str) -> str | None:
        patterns = [
            rf'<meta[^>]+property=["\']{re.escape(prop)}["\'][^>]+content=["\']([^"\']+)["\']',
            rf'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']{re.escape(prop)}["\']',
            rf'<meta[^>]+name=["\']{re.escape(prop)}["\'][^>]+content=["\']([^"\']+)["\']',
        ]
        for pattern in patterns:
            match = re.search(pattern, html, re.IGNORECASE)
            if match:
                return match.group(1)
        return None

    @staticmethod
    def _extract_title(html: str) -> str | None:
        match = re.search(r"<title[^>]*>([^<]+)</title>", html, re.IGNORECASE)
        return match.group(1).strip() if match else None

    @staticmethod
    def _missing_elements(findings: dict) -> list[str]:
        missing = []
        if not findings.get("title"):
            missing.append("Titre absent")
        if not findings.get("description"):
            missing.append("Description absente")
        if not findings.get("published_time"):
            missing.append("Date de publication absente")
        return missing