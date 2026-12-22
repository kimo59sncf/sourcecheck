import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'SourceCheck — Vérification technique de vidéos',
    template: '%s | SourceCheck',
  },
  description:
    'SourceCheck analyse les vidéos par URL pour détecter les indices de génération artificielle, de manipulation et d\'altération, avec une méthodologie transparente et des limites claires.',
  metadataBase: new URL('https://sourcecheck.example.com'),
  openGraph: {
    title: 'SourceCheck — Vérification technique de vidéos',
    description:
      'Analyse technique de vidéos par URL : indices de génération IA, manipulation, provenance et limites.',
    type: 'website',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SourceCheck — Vérification technique de vidéos',
    description:
      'Analyse technique de vidéos par URL : indices de génération IA, manipulation, provenance et limites.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}