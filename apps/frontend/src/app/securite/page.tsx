import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sécurité',
  description:
    'Mesures de sécurité de SourceCheck : protection SSRF, validation des URLs, chiffrement et isolation des workers.',
};

export default function SecuritePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Sécurité</h1>
      <p className="mt-4 text-slate-600">
        SourceCheck applique des mesures de sécurité strictes pour protéger les
        utilisateurs et l'infrastructure.
      </p>
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">
          Protection SSRF
        </h2>
        <p className="mt-4 text-slate-600">
          Toute URL soumise est validée et protégée contre l'accès aux services
          internes, aux métadonnées cloud et aux ressources sensibles. Les
          adresses IP privées et réservées sont bloquées.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">
          Autres mesures
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
          <li>Validation stricte des entrées.</li>
          <li>Isolation des workers d'analyse.</li>
          <li>Gestion sécurisée des secrets.</li>
          <li>Chiffrement des données sensibles.</li>
        </ul>
      </section>
    </main>
  );
}