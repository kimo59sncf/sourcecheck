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

export function UrlForm() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
      const response = await fetch(`${apiUrl}/api/v1/url-validation/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        throw new Error(`Erreur ${response.status}`);
      }

      const data = (await response.json()) as ValidationResult;
      setResult(data);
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
          {loading ? 'Vérification…' : 'Vérifier'}
        </button>
      </form>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-4 rounded-lg bg-slate-50 p-4 text-sm">
          {result.valid ? (
            <div className="space-y-1">
              <p className="font-medium text-slate-900">
                {result.supported
                  ? `Plateforme détectée : ${result.platform}`
                  : 'URL valide mais plateforme non supportée'}
              </p>
              <p className="text-slate-600">
                Sécurité SSRF : {result.safe ? 'URL sûre' : 'URL bloquée'}
              </p>
              {result.normalized && (
                <p className="break-all text-slate-500">
                  Normalisée : {result.normalized}
                </p>
              )}
            </div>
          ) : (
            <p className="text-red-700">
              URL invalide{result.reason ? ` (${result.reason})` : ''}
            </p>
          )}
        </div>
      )}
    </div>
  );
}