import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// A thin server layout so this route can carry real per-page metadata
// while app/rome/page.tsx itself stays a client component (it needs
// scroll listeners for the header and the journey map).
export const metadata: Metadata = {
  title: 'Rome — Metkish',
  description:
    'Italy · October 2026 — three days exploring Rome, from the Pantheon and Colosseum to the Vatican and an audience with the Pope.',
  alternates: {
    canonical: 'https://www.metkish.com/rome',
  },
  openGraph: {
    title: 'Rome — Metkish',
    description:
      'Italy · October 2026 — three days exploring Rome, from the Pantheon and Colosseum to the Vatican and an audience with the Pope.',
    url: 'https://www.metkish.com/rome',
    images: [
      {
        url: '/og/og-rome.jpg',
        width: 1200,
        height: 630,
        alt: 'Rome — Metkish',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rome — Metkish',
    description:
      'Italy · October 2026 — three days exploring Rome, from the Pantheon and Colosseum to the Vatican and an audience with the Pope.',
    images: ['/og/og-rome.jpg'],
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
const ROME_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Rome',
  datePublished: '2026-11-09',
  dateModified: '2026-11-10',
  description:
    'Italy · October 2026 — three days exploring Rome, from the Pantheon and Colosseum to the Vatican and an audience with the Pope.',
  image: ['https://www.metkish.com/og/og-rome.jpg'],
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.metkish.com/rome',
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

export default function RomeLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ROME_JSON_LD) }}
      />
      {children}
    </>
  );
}
