import type { Metadata, Viewport } from "next";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { DATA } from "@/data/resume";

/* Self-hosted static IBM Plex (latin subset, OFL; see app/fonts/OFL-IBM-Plex.txt).
   Not next/font/google: in CI, Google served font URLs that Turbopack's font
   loader rejects ("next/font/google queries have exactly one entry"), so the
   build depended on what one network request happened to return. Local files
   make every build identical, which the pixel-exact social card also needs.

   Variables are --font-plex-*, never --font-sans/--font-mono: Tailwind 4
   generates those from @theme, and a clash creates a silent self-reference. */
const plexSans = localFont({
  src: [
    { path: "./fonts/plex-sans-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/plex-sans-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/plex-sans-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/plex-sans-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "./fonts/plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/plex-mono-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/plex-mono-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

const SITE = "https://cyrilkuriakose.github.io";
const TITLE = `${DATA.name} | ${DATA.title}, ${DATA.focus}`;
/** One description for the page, Open Graph and Twitter, so they cannot disagree. */
const DESCRIPTION = DATA.description;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9fc" },
    { media: "(prefers-color-scheme: dark)", color: "#091225" },
  ],
};

/**
 * The social card URL, versioned by the PNG's content hash: link-preview
 * scrapers cache og:image by URL, so a regenerated card at an unchanged URL can
 * keep showing the old one. The card itself is generated from DATA by
 * tests/visual/og-card.spec.ts (`npm run og:update`).
 */
const OG_IMAGE = `/og.png?v=${createHash("sha256")
  .update(readFileSync(join(process.cwd(), "public/og.png")))
  .digest("hex")
  .slice(0, 8)}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SITE },
  keywords: [
    "Major Incident Management",
    "ITIL",
    "ITSM",
    "Problem Management",
    "Change Management",
    "ServiceNow",
    "Incident Manager",
    "Service Delivery",
    "Microsoft Azure",
    "Cyril Kuriakose",
  ],
  authors: [{ name: DATA.name }],
  creator: DATA.name,
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE,
    siteName: DATA.name,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: `${DATA.name}, ${DATA.title}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

/** Structured data, built from DATA so it always matches what the page renders. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: DATA.name,
  jobTitle: DATA.title,
  description: DESCRIPTION,
  url: SITE,
  image: `${SITE}${DATA.avatar.jpg}`,
  email: `mailto:${DATA.contact.email}`,
  telephone: DATA.contact.tel,
  address: { "@type": "PostalAddress", addressLocality: "Idukki", addressRegion: "Kerala", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: DATA.work[0].company, url: DATA.work[0].url },
  alumniOf: DATA.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
  hasCredential: DATA.certifications.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: c.name,
    credentialCategory: "certification",
  })),
  knowsAbout: [...DATA.competencies],
  sameAs: DATA.contact.social.map((s) => s.url),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // Font variables go on <html>, not <body>: @theme's --font-sans is declared
    // on :root and resolves its var() THERE, so variables set on <body> would be
    // undefined at :root and every consumer would silently fall back.
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-canvas focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-ink focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-focus"
        >
          Skip to main content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
