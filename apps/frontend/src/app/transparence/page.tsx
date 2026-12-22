import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Transparence',
  description:
    'La politique de transparence de SourceCheck : limites des détecteurs, correction des erreurs et distinction entre authenticité technique et véracité.',
};

export default function TransparencePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Transparence</h1>
      <p className="mt-4 text-slate-600">
        SourceCheck distingue clairement l'authenticité technique, la véracité
        du discours, la provenance, la similarité et les indices de génération
        artificielle.
      </p>
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">
          Limites des détecteurs
        </h2>
        <p className="mt-4 text-slate-600">
          Aucun détecteur d'IA n'est infaillible. L'absence d'indice IA n'est
          pas une preuve d'absence d'IA. Les résultats sont toujours accompagnés
          de leur niveau de confiance et de leurs limites.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">
          Politique de correction
        </h2>
        <p className="mt-4 text-slate-600">
          Tout résultat peut être contesté. En cas d'erreur avérée, le
          certificat associé est corrigé ou révoqué, avec traçabilité complète.
        </p>
      </section>
    </main>
  );
}