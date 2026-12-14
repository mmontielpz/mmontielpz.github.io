import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeToggle } from "../components/ThemeToggle";
import { site } from "../content/site";
import { pageMetadata } from "./metadata";
import "./globals.css";

export const metadata: Metadata = {
  ...pageMetadata({ title: site.specialization, description: site.summary, path: "/" }),
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.specialization}`, template: `%s | ${site.name}` },
  authors: [{ name: site.fullName, url: site.url }],
  icons: { icon: "/favicon.svg" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  url: site.url,
  jobTitle: site.specialization,
  honorificSuffix: "Ph.D.",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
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
              <p className="footer-note">{site.specialization}</p>
            </div>
            <ul className="footer-links" aria-label="Footer links">
              <li><Link href="/contact/">Contact &amp; profiles</Link></li>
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
