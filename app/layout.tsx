import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { INSTAGRAM_URL, PINTEREST_URL } from "@/lib/social-links";
import "./globals.css";

// Self-hosted, local copies of the same four Google Fonts (Poppins,
// Fredoka, Playfair Display, Caveat) previously loaded via
// next/font/google -- same families, same weights, same latin subset,
// same --font-poppins / --font-fredoka / --font-playfair / --font-caveat
// CSS variable names, so every existing usage of them across the site
// (e.g. Tailwind arbitrary-value classes referencing those variables)
// needs no change.
// Switched from next/font/google to next/font/local because Turbopack's
// Google Fonts loader fetches font metadata/files over the network at
// dev-server start and build time; when that network path to
// fonts.googleapis.com is unreliable it either hard-crashes ("Module not
// found: Can't resolve '@vercel/turbopack-next/internal/font/google/font'")
// or silently falls back to a substitute system font, which is what made
// the site's typography appear to change after that crash was first
// "fixed" by only clearing the build cache. Vendoring the actual font
// files (sourced from the @fontsource npm packages, which redistribute
// the official Google Fonts files unmodified under the same SIL Open
// Font License -- see app/fonts/OFL-LICENSE.txt) removes that network
// dependency entirely, so the real typography now loads identically
// every time, online or offline.
const poppins = localFont({
  src: [
    { path: "./fonts/poppins/poppins-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/poppins/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins/poppins-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

// preload: false -- Fredoka's only className reference anywhere in the
// codebase is inside components/ui/scroll-expansion-hero.tsx's
// mediaSrc-gated branch, and the homepage (its only caller) passes
// bgImageSrc instead of mediaSrc -- so this family isn't actually
// rendered on any current page, confirmed against the live homepage
// HTML. Every page was still forcing its three weights to download via
// an eager <link rel="preload"> in <head>, competing with each page's
// own hero image for early bandwidth on mobile, for a font nothing
// currently paints. Kept loadable (not removed) in case a future
// mediaSrc call site needs it; display: 'swap' covers that case.
const fredoka = localFont({
  src: [
    { path: "./fonts/fredoka/fredoka-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/fredoka/fredoka-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/fredoka/fredoka-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-fredoka",
  display: "swap",
  preload: false,
});

const playfair = localFont({
  src: [
    { path: "./fonts/playfair-display/playfair-display-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/playfair-display/playfair-display-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/playfair-display/playfair-display-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-playfair",
  display: "swap",
});

// preload: false -- Caveat is declared/vendored but not currently used
// by any component's className anywhere in the codebase (verified via a
// full-repo search). Keep the family available via its CSS variable for
// future use, just stop forcing an unconditional download of it on every
// page load.
const caveat = localFont({
  src: [
    { path: "./fonts/caveat/caveat-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/caveat/caveat-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-caveat",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.metkish.com"),
  title: "Metkish — Independent Travel, Real Costs & Practical Guides",
  description: "Honest travel stories, actual trip costs and practical guides based on firsthand experiences. Independent travel with a comfort-first approach.",
  alternates: {
    canonical: "https://www.metkish.com/",
  },
  openGraph: {
    title: "Metkish — Independent Travel, Real Costs & Practical Guides",
    description: "Honest travel stories, actual trip costs and practical guides based on firsthand experiences. Independent travel with a comfort-first approach.",
    url: "https://www.metkish.com/",
    siteName: "Metkish",
    images: [
      {
        // A real hero photo (the homepage's own scroll-hero background),
        // cropped to the standard OG size (1200x630) — not the small
        // Metkish logo, which used to fill almost the whole
        // WhatsApp/Facebook preview instead of giving a real sense of the
        // site. This is the site-wide default; individual pages (e.g. each
        // destination) override it with their own image below.
        url: "/og/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Metkish — travel, memories, places worth remembering",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Metkish — Independent Travel, Real Costs & Practical Guides",
    description: "Honest travel stories, actual trip costs and practical guides based on firsthand experiences. Independent travel with a comfort-first approach.",
    images: ["/og/og-home.jpg"],
  },
  icons: {
    icon: "/metkish-logo.png",
  },
  other: {
    "p:domain_verify": "ff6b4d9f872ed1181a6a09e692cda13f",
  },
};

// Site-wide Organization + WebSite + Person structured data (JSON-LD).
//
// Added so AI search/answer engines and traditional search engines have a
// machine-readable identity for the site itself, not just for individual
// destination/guide pages (which carry their own BlogPosting JSON-LD --
// see e.g. app/tenerife/layout.tsx, whose `author` now references the
// Person entity below by @id instead of repeating the Organization).
//
// Updated per the approved brand repositioning (no longer "family
// travel" exclusively -- independent travel, real costs, practical
// planning, comfort-first). Every value is either the approved copy
// given for this update, or a fact already published elsewhere on the
// live site:
// - name/url/logo: same values already used in every destination page's
//   BlogPosting JSON-LD.
// - description/slogan: the approved brand description and brand
//   message for this update.
// - sameAs: the same Instagram/Pinterest URLs already used by the
//   footer on every page (lib/social-links.ts) -- these are the brand's
//   own profiles, not attributed to the Person below.
// - email: the same info@metkish.com address already shown as a mailto
//   link in the footer of every page.
//
// @id values are stable, dereferenceable-looking fragment identifiers
// anchored on the canonical homepage URL (#organization, #website,
// #metka-kuzmic) so every page's JSON-LD that needs to reference one of
// these three entities (Organization, WebSite, Person) can point at it
// by @id instead of re-declaring it, avoiding duplicate/conflicting
// entity data across pages.
//
// No datePublished/dateModified are included here -- verified publication
// dates are a separate, still-open piece of work (see the GEO follow-up
// report) and are deliberately not guessed at.
const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://www.metkish.com/#organization',
  name: 'Metkish',
  url: 'https://www.metkish.com',
  logo: {
    '@type': 'ImageObject',
    url: 'https://www.metkish.com/metkish-logo.png',
  },
  description:
    'Independent travel, actual costs, practical planning and honest insights from firsthand experience.',
  slogan: 'Real travel. Real experiences. Comfort first.',
  email: 'info@metkish.com',
  sameAs: [INSTAGRAM_URL, PINTEREST_URL],
  founder: { '@id': 'https://www.metkish.com/#metka-kuzmic', name: 'Metka Kuzmič' },
};

const WEBSITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://www.metkish.com/#website',
  name: 'Metkish',
  url: 'https://www.metkish.com',
  description:
    'Independent travel, actual costs, practical planning and honest insights from firsthand experience.',
  publisher: { '@id': 'https://www.metkish.com/#organization' },
};

// Person entity for Metka Kuzmič, the founder and author of Metkish.
// Only verified, already-approved facts: name, founder/author role, her
// About page as her bio URL, and a worksFor link to the Organization
// above. Deliberately no social-profile sameAs, no professional
// credentials, no "travel agency"/"professional planner" framing, and no
// qualifications of any kind -- none of that has been verified, and the
// approved brand positioning explicitly rules out describing Metkish as
// a travel agency or the founder as a professional trip organiser.
const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://www.metkish.com/#metka-kuzmic',
  name: 'Metka Kuzmič',
  url: 'https://www.metkish.com/about',
  jobTitle: 'Founder',
  description: 'Founder and author of Metkish, an independent travel website.',
  worksFor: { '@id': 'https://www.metkish.com/#organization' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`h-full antialiased scroll-smooth ${poppins.variable} ${fredoka.variable} ${playfair.variable} ${caveat.variable}`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_JSON_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
