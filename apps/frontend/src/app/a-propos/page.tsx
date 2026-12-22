import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'À propos',
  description:
    'SourceCheck est une plateforme indépendante de vérification technique de vidéos par URL, fondée sur la transparence et l\'honnêteté technique.',
};

export default function AProposPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900">À propos</h1>
      <p className="mt-4 text-slate-600">
        SourceCheck est une plateforme indépendante de vérification technique de
        vidéos accessible par URL. Elle aide à comprendre si une vidéo présente
        des indices de génération artificielle, de manipulation ou d'altération,
        et si une source originale identifiable existe.
      </p>
      <p className="mt-4 text-slate-600">
        SourceCheck ne certifie pas la vérité d'un discours et ne procède à
        aucune reconnaissance faciale nominative ni biométrie. Les certificats
        concernent une vidéo précise, jamais l'identité d'un créateur.
      </p>
    </main>
  );
}