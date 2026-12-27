import { pageMetadata } from "../metadata";
import Link from "next/link";
import { Mail, QrCode } from "lucide-react";
import ProfileLink from "../../components/ProfileLink";
import { site } from "../../content/site";

const INQUIRY_FIELDS = [
  "Organization or team",
  "Technical problem",
  "Desired outcome",
  "Expected timeline",
  "Constraints",
];
const inquirySubject = encodeURIComponent("Independent AI project inquiry");
const inquiryBody = encodeURIComponent(INQUIRY_FIELDS.map((field) => `${field}: `).join("\r\n"));
const inquiryEmail = `mailto:${site.contactEmail}?subject=${inquirySubject}&body=${inquiryBody}`;

export const metadata = pageMetadata({
  title: "Contact & Profiles",
  description: "Discuss an independent AI research or engineering project with Miguel López-Montiel, Ph.D. Find his public email, digital business card, and professional profiles.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <article className="prose">
      <p className="hero-eyebrow">Direct Contact &amp; Verified Channels</p>
      <h1>Contact &amp; Profiles</h1>
      <p className="page-intro">
        For applied AI or machine learning engineering roles, research inquiries, and open-source collaboration, reach out directly by email, via the digital business card, or through the verified profiles below.
      </p>

      <section aria-labelledby="project-inquiry">
        <h2 id="project-inquiry" tabIndex={-1} style={{ scrollMarginTop: "1rem" }}>Project inquiries</h2>
        <p>For independent AI research or engineering, email a brief, non-confidential summary covering the following.</p>
        <ul>
          {INQUIRY_FIELDS.map((field) => <li key={field}>{field}</li>)}
        </ul>
        <a className="button button-primary" href={inquiryEmail}>Email a project inquiry</a>
      </section>

      <h2>Direct contact &amp; digital card</h2>
      <div className="card-grid" style={{ marginBottom: "2rem" }}>
        <article className="card">
          <h3><a href={`mailto:${site.contactEmail}`} style={{ display: "inline-flex", alignItems: "center", gap: ".45rem" }}><Mail size={18} aria-hidden="true" /> Email</a></h3>
          <p><code>{site.contactEmail}</code></p>
        </article>
        <article className="card">
          <h3><Link href="/card/" style={{ display: "inline-flex", alignItems: "center", gap: ".45rem" }}><QrCode size={18} aria-hidden="true" /> Digital Business Card</Link></h3>
          <p>Interactive contact card with vCard download and QR code for in-person networking.</p>
          <div className="card-links">
            <Link href="/card/">Open card</Link>
            <Link href="/card/?view=qr">Open QR code</Link>
          </div>
        </article>
      </div>

      <h2>Professional profiles</h2>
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
        <strong>CV &amp; Verification Records:</strong> A public downloadable CV PDF is omitted from the open web to
        protect personal contact details. Verified career and publication records are available on{" "}
        <Link href="/experience/">Experience</Link>, <Link href="/research/">Research</Link>, and{" "}
        <a href="https://orcid.org/0000-0001-5367-9801">ORCID</a>.
      </div>
    </article>
  );
}
