'use client';

import { useState } from 'react';

interface ValidationResult {
  valid: boolean;
  safe?: boolean;
  platform?: string | null;
  supported?: boolean;
  normalized?: string;
  hostname?: string;
  reason?: string;
}

interface AnalysisResponse {
  jobId: string;
  videoId: string;
  status: string;
  platform: string | null;
  supported: boolean;
}

/** Envoie un événement analytics Umami si configuré (aucune donnée personnelle). */
function trackEvent(name: string, data?: Record<string, unknown>) {
  if (typeof window !== 'undefined') {
    const w = window as unknown as {
      umami?: { track: (n: string, d?: Record<string, unknown>) => void };
    };
    w.umami?.track(name, data);
  }
}

export function UrlForm() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    setAnalysis(null);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

      // 1. Lancer l'analyse (le backend valide l'URL et vérifie la sécurité SSRF)
      trackEvent('analysis_started');
      const response = await fetch(`${apiUrl}/api/v1/analysis`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as
          | { message?: string }
          | null;
        trackEvent('analysis_failed', { status: response.status });
        throw new Error(body?.message ?? `Erreur ${response.status}`);
      }

      const data = (await response.json()) as AnalysisResponse;
      setAnalysis(data);
      trackEvent('analysis_completed', {
        platform: data.platform ?? 'unknown',
        supported: data.supported,
      });
      if (!data.supported) {
        trackEvent('analysis_access_limited');
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Une erreur est survenue.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row">
        <label htmlFor="video-url" className="sr-only">
          URL de la vidéo
        </label>
        <input
          id="video-url"
          type="url"
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://www.youtube.com/watch?v=..."
          className="flex-1 rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Analyse en cours…' : 'Analyser'}
        </button>
      </form>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {analysis && (
        <div className="mt-4 rounded-lg bg-slate-50 p-4 text-sm">
          <div className="space-y-1">
            <p className="font-medium text-slate-900">
              {analysis.supported
                ? `Analyse lancée — plateforme : ${analysis.platform}`
                : 'Analyse lancée — plateforme non supportée (analyse limitée aux métadonnées)'}
            </p>
            <p className="text-slate-600">
              Statut : {analysis.status} · Identifiant :{' '}
              <code className="rounded bg-slate-200 px-1">
                {analysis.jobId}
              </code>
            </p>
            <p className="text-slate-500">
              Le rapport sera disponible sur{' '}
              <code className="rounded bg-slate-200 px-1">
                /api/v1/analysis/{analysis.jobId}/report
              </code>{' '}
              une fois l'analyse terminée.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}