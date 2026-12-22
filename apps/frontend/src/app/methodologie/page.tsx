import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Méthodologie',
  description:
    'Comment SourceCheck analyse les vidéos : moteurs d\'analyse, niveau de confiance, limites et traçabilité des résultats.',
};

export default function MethodologiePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Méthodologie</h1>
      <p className="mt-4 text-slate-600">
        SourceCheck applique une méthodologie transparente et documentée pour
        l'analyse technique des vidéos. Chaque résultat indique la méthode
        utilisée, les sources disponibles, le niveau de confiance et les limites.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">
          Ce qui est réellement vérifié
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
          <li>Indices de génération artificielle (anomalies vidéo et audio).</li>
          <li>Indices de manipulation ou d'altération.</li>
          <li>Provenance et sources originales identifiables.</li>
          <li>Cohérence du contexte (dates, descriptions, métadonnées).</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">
          Ce qui ne peut pas être vérifié
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
          <li>La véracité du discours contenu dans la vidéo.</li>
          <li>L'authenticité garantie à 100 % (aucun détecteur n'est infaillible).</li>
          <li>Les médias inaccessibles (DRM, restrictions, authentification).</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">
          Niveaux de confiance
        </h2>
        <p className="mt-4 text-slate-600">
          Chaque résultat est accompagné d'un niveau de confiance justifié
          (0 à 1). L'absence d'indice IA n'est pas une preuve d'absence d'IA.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">
          Traçabilité
        </h2>
        <p className="mt-4 text-slate-600">
          Chaque analyse enregistre la date, la version du modèle, la méthode et
          les sources. Un certificat technique peut être émis pour une vidéo
          précise, jamais pour une personne.
        </p>
      </section>
    </main>
  );
}