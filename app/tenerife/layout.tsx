import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// A thin server layout so this route can carry real per-page metadata
// while app/tenerife/page.tsx itself stays a client component (it needs
// scroll listeners for the header and the journey map).
export const metadata: Metadata = {
  title: 'Tenerife — Metkish',
  description:
    'Spain · Canary Islands · July 2026 — an island we could easily come back to.',
  alternates: {
    canonical: 'https://www.metkish.com/tenerife',
  },
  openGraph: {
    title: 'Tenerife — Metkish',
    description:
      'Spain · Canary Islands · July 2026 — an island we could easily come back to.',
    url: 'https://www.metkish.com/tenerife',
    images: [
      {
        url: '/og/og-tenerife.jpg',
        width: 1200,
        height: 630,
        alt: 'Tenerife — Metkish',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tenerife — Metkish',
    description:
      'Spain · Canary Islands · July 2026 — an island we could easily come back to.',
    images: ['/og/og-tenerife.jpg'],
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
const TENERIFE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Tenerife',
  datePublished: '2026-09-10',
  dateModified: '2026-11-04',
  description:
    'Spain · Canary Islands · July 2026 — an island we could easily come back to.',
  image: ['https://www.metkish.com/og/og-tenerife.jpg'],
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.metkish.com/tenerife',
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

export default function TenerifeLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(TENERIFE_JSON_LD) }}
      />
      {children}
    </>
  );
}
