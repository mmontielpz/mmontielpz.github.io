import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "../components/JsonLd";
import NavLinks from "../components/NavLinks";
import { ThemeToggle } from "../components/ThemeToggle";
import { homeDescription, person } from "../content/structured-data";
import { site } from "../content/site";
import { pageMetadata } from "./metadata";
import { mono, sans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  ...pageMetadata({ title: site.specialization, description: homeDescription, path: "/" }),
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.specialization}`, template: `%s | ${site.name}` },
  authors: [{ name: site.fullName, url: site.url }],
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <JsonLd data={person} />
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
              <NavLinks items={site.navigation} />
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
              <p className="footer-note">{site.specialization} · {site.tagline}</p>
            </div>
            <div>
              <nav className="footer-nav" aria-label="Secondary navigation">
                <ul className="footer-links">
                  {site.secondaryNavigation.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link></li>)}
                </ul>
              </nav>
              <ul className="footer-links" aria-label="Footer links">
                {site.profiles.map((p) => (
                  <li key={p.href}>
                    <a href={p.href}>{p.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
