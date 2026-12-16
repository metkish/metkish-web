import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// A thin server layout so this route can carry real per-page metadata
// while app/iceland/page.tsx itself stays a client component (it needs
// scroll listeners for the header and the journey maps).
export const metadata: Metadata = {
  title: 'Iceland — Metkish',
  description:
    'Reykjavík · October 2025 — five days of waterfalls, glaciers and landscapes unlike anywhere we’d been before.',
  alternates: {
    canonical: 'https://www.metkish.com/iceland',
  },
  openGraph: {
    title: 'Iceland — Metkish',
    description:
      'Reykjavík · October 2025 — five days of waterfalls, glaciers and landscapes unlike anywhere we’d been before.',
    url: 'https://www.metkish.com/iceland',
    images: [
      {
        url: '/og/og-iceland.jpg',
        width: 1200,
        height: 630,
        alt: 'Iceland — Metkish',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Iceland — Metkish',
    description:
      'Reykjavík · October 2025 — five days of waterfalls, glaciers and landscapes unlike anywhere we’d been before.',
    images: ['/og/og-iceland.jpg'],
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
const ICELAND_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Iceland',
  datePublished: '2026-11-12',
  dateModified: '2026-11-13',
  description:
    'Reykjavík · October 2025 — five days of waterfalls, glaciers and landscapes unlike anywhere we’d been before.',
  image: ['https://www.metkish.com/og/og-iceland.jpg'],
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.metkish.com/iceland',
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

export default function IcelandLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ICELAND_JSON_LD) }}
      />
      {children}
    </>
  );
}
