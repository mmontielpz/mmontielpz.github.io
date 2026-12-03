import type { Metadata } from "next";
import Link from "next/link";
import { site } from "../../content/site";

export const metadata: Metadata = {
  title: "Contact & Profiles",
  description: "Verified public professional profiles and collaboration channels for Miguel López, Ph.D.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <article className="prose">
      <p className="hero-eyebrow">Public Channels &amp; Academic Profiles</p>
      <h1>Contact &amp; Profiles</h1>
      <p className="page-intro">
        For engineering leadership, applied AI / research engineering opportunities, open-source collaboration, or
        academic inquiries, connect through any verified public profile below.
      </p>

      <div className="card-grid" style={{ marginBottom: "2rem" }}>
        {site.profiles.map((p) => (
          <article key={p.href} className="card">
            <h3><a href={p.href}>{p.label} ↗</a></h3>
            <p><code>{p.handle}</code></p>
          </article>
        ))}
      </div>

      <div className="notice-box">
        <strong>CV &amp; Direct Email:</strong> A public downloadable CV PDF and direct email address are omitted
        until explicitly reviewed and approved for publication by the owner. Verified career and publication records
        are available on <Link href="/experience/">Experience</Link>, <Link href="/research/">Research</Link>, and{" "}
        <a href="https://orcid.org/0000-0001-5367-9801">ORCID</a>.
      </div>
    </article>
  );
}
