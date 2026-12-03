import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeToggle } from "../components/ThemeToggle";
import { site } from "../content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: `${site.headline} ${site.subheadline}.`,
  authors: [{ name: site.fullName, url: site.url }],
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.headline} | ${site.name}`,
    description: site.summary,
    images: [{ url: "/og-card.png", width: 1200, height: 630, alt: `${site.name} — ${site.headline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.headline} | ${site.name}`,
    description: site.summary,
    images: ["/og-card.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  url: site.url,
  jobTitle: "AI Engineering Leader & Researcher",
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Instituto Politécnico Nacional" },
    { "@type": "CollegeOrUniversity", name: "Autonomous University of Baja California" },
  ],
  sameAs: site.profiles.map((p) => p.href),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <header className="site-header">
          <Link className="site-name" href="/">
            {site.name}
          </Link>
          <div className="header-right">
            <nav aria-label="Main navigation">
              <ul>
                {site.navigation.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <ThemeToggle />
          </div>
        </header>
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer">
          <div className="footer-inner">
            <div>
              <strong>{site.name}</strong>
              <p className="footer-note">
                Research → Apply → Build → Lead → Teach · Static, zero-tracker personal platform.
              </p>
            </div>
            <ul className="footer-links" aria-label="Footer links">
              <li><Link href="/contact/">Contact &amp; CV</Link></li>
              {site.profiles.map((p) => (
                <li key={p.href}>
                  <a href={p.href}>{p.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
