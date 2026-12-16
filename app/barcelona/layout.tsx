import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// A thin server layout so this route can carry real per-page metadata
// while app/barcelona/page.tsx itself stays a client component (it needs
// scroll listeners for the header and the journey map).
export const metadata: Metadata = {
  title: 'Barcelona — Metkish',
  description:
    'Spain · Catalonia · October 2026 — a city that surprised us in more ways than one.',
  alternates: {
    canonical: 'https://www.metkish.com/barcelona',
  },
  openGraph: {
    title: 'Barcelona — Metkish',
    description:
      'Spain · Catalonia · October 2026 — a city that surprised us in more ways than one.',
    url: 'https://www.metkish.com/barcelona',
    images: [
      {
        url: '/og/og-barcelona.jpg',
        width: 1200,
        height: 630,
        alt: 'Barcelona — Metkish',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Barcelona — Metkish',
    description:
      'Spain · Catalonia · October 2026 — a city that surprised us in more ways than one.',
    images: ['/og/og-barcelona.jpg'],
  },
};

// BlogPosting structured data -- only verified, already-published facts
// (title, description, canonical URL, OG image, the author -- Metka
// Kuzmic, referenced by @id, see app/layout.tsx's PERSON_JSON_LD -- and
// the Metkish Organization as publisher, also referenced by @id).
// datePublished/dateModified are verified from this page's actual first
// production deployment and most recent confirmed reader-facing content
// change (git history, main branch, first-parent -- see the GEO
// follow-up report for method and evidence) -- never guessed, and never
// set from a styling/technical/deploy-only commit.
const BARCELONA_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Barcelona',
  datePublished: '2026-11-04',
  dateModified: '2026-11-10',
  description:
    'Spain · Catalonia · October 2026 — a city that surprised us in more ways than one.',
  image: ['https://www.metkish.com/og/og-barcelona.jpg'],
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.metkish.com/barcelona',
  },
  author: { '@id': 'https://www.metkish.com/#metka-kuzmic', name: 'Metka Kuzmič' },
  publisher: {
    '@id': 'https://www.metkish.com/#organization',
    '@type': 'Organization',
    name: 'Metkish',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.metkish.com/metkish-logo.png',
    },
  },
};

export default function BarcelonaLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BARCELONA_JSON_LD) }}
      />
      {children}
    </>
  );
}
