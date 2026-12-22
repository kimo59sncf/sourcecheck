import { UrlForm } from '@/components/UrlForm';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <header className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Vérifiez la provenance technique d'une vidéo
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          SourceCheck analyse une vidéo à partir de son URL pour détecter les
          indices de génération artificielle, de manipulation et d'altération,
          avec une méthodologie transparente et des limites claires.
        </p>
      </header>

      <section className="mt-12">
        <UrlForm />
      </section>

      <section className="mt-16 grid gap-6 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Analyse technique
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Indices de génération IA, anomalies vidéo et audio, analyse de la
            voix et de la provenance.
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Transparence
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Chaque résultat indique la méthode, les sources, le niveau de
            confiance et les limites de l'analyse.
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Respect des règles
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Aucun contournement de DRM, de CAPTCHA ou de restriction d'accès.
            Seules les données autorisées sont analysées.
          </p>
        </div>
      </section>

      <section className="mt-16 rounded-lg bg-slate-50 p-8">
        <h2 className="text-xl font-semibold text-slate-900">
          Ce que SourceCheck ne fait pas
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
          <li>SourceCheck ne garantit pas la véracité d'un discours.</li>
          <li>L'absence d'indice IA n'est pas une preuve d'absence d'IA.</li>
          <li>Aucune reconnaissance faciale nominative ni biométrie.</li>
          <li>Un certificat concerne une vidéo précise, jamais une personne.</li>
        </ul>
      </section>
    </main>
  );
}