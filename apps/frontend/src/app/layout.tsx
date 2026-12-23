import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sourcecheck.example.com';

const UMAMI_URL = process.env.NEXT_PUBLIC_UMAMI_URL; // ex: https://analytics.example.com
const UMAMI_ID = process.env.NEXT_PUBLIC_UMAMI_ID; // ex: 1a2b3c4d-...

export const metadata: Metadata = {
  title: {
    default: 'SourceCheck — Vérification technique de vidéos',
    template: '%s | SourceCheck',
  },
  description:
    "SourceCheck analyse les vidéos par URL pour détecter les indices de génération artificielle, de manipulation et d'altération, avec une méthodologie transparente et des limites claires.",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'SourceCheck — Vérification technique de vidéos',
    description:
      'Analyse technique de vidéos par URL : indices de génération IA, manipulation, provenance et limites.',
    type: 'website',
    locale: 'fr_FR',
    url: SITE_URL,
    siteName: 'SourceCheck',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SourceCheck — Vérification technique de vidéos',
    description:
      'Analyse technique de vidéos par URL : indices de génération IA, manipulation, provenance et limites.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

/** Données structurées Schema.org : Organization + WebSite + WebApplication */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'SourceCheck',
      url: SITE_URL,
      description:
        "Plateforme indépendante de vérification technique de vidéos par URL.",
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'SourceCheck',
      inLanguage: 'fr-FR',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/#webapp`,
      name: 'SourceCheck',
      url: SITE_URL,
      applicationCategory: 'SecurityApplication',
      operatingSystem: 'Web',
      description:
        "Vérification technique de vidéos par URL : indices de génération artificielle, manipulation, provenance. Aucune reconnaissance faciale ni biométrie.",
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'EUR',
      },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {/* Analytics Umami — chargé uniquement si configuré.
            Respecte la vie privée : pas de cookies, pas de données personnelles. */}
        {UMAMI_URL && UMAMI_ID && (
          <Script
            src={`${UMAMI_URL}/script.js`}
            data-website-id={UMAMI_ID}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}