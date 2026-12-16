import { pageMetadata } from "../metadata";
import Link from "next/link";
import ProfileLink from "../../components/ProfileLink";
import { site } from "../../content/site";

export const metadata = pageMetadata({
  title: "Contact & Profiles",
  description: "Verified public professional profiles and collaboration channels for Miguel López-Montiel, Ph.D.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <article className="prose">
      <p className="hero-eyebrow">Public Channels &amp; Academic Profiles</p>
      <h1>Contact &amp; Profiles</h1>
      <p className="page-intro">
        For applied AI or machine learning engineering roles, research inquiries, and open-source collaboration, use the public profiles below.
      </p>

      <h2 className="visually-hidden">Professional profiles</h2>
      <div className="card-grid" style={{ marginBottom: "2rem" }}>
        {site.profiles.map((p) => (
          <article key={p.href} className="card">
            <h3><ProfileLink profile={p} /></h3>
            <p><code>{p.handle}</code></p>
          </article>
        ))}
      </div>

      <h2>Academic indexes</h2>
      <ul>{site.academicProfiles.map((p) => <li key={p.href}><a href={p.href}>{p.label}</a></li>)}</ul>

      <div className="notice-box">
        <strong>CV &amp; Direct Email:</strong> A public downloadable CV PDF and direct email address are omitted
        until explicitly reviewed and approved for publication by the owner. Verified career and publication records
        are available on <Link href="/experience/">Experience</Link>, <Link href="/research/">Research</Link>, and{" "}
        <a href="https://orcid.org/0000-0001-5367-9801">ORCID</a>.
      </div>
    </article>
  );
}
