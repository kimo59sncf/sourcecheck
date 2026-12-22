import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Confidentialité',
  description:
    'Politique de confidentialité de SourceCheck : minimisation des données, consentement, durées de conservation et droits RGPD.',
};

export default function ConfidentialitePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Confidentialité</h1>
      <p className="mt-4 text-slate-600">
        SourceCheck applique le principe de minimisation des données et respecte
        le RGPD.
      </p>
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">
          Données collectées
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
          <li>URL soumise pour analyse (nécessaire au service).</li>
          <li>Métadonnées publiques autorisées de la vidéo.</li>
          <li>Données de compte (email) si inscription.</li>
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">
          Vos droits
        </h2>
        <p className="mt-4 text-slate-600">
          Droit d'accès, de rectification, d'effacement et d'opposition.
          Les durées de conservation sont documentées et limitées.
        </p>
      </section>
    </main>
  );
}