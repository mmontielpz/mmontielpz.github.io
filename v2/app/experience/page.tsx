import type { Metadata } from "next";
import Link from "next/link";
import { education, experience, talksAndProceedings } from "../../content/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Verified career trajectory across technical leadership, university teaching, applied research, education, and conference proceedings.",
  alternates: { canonical: "/experience/" },
};

export default function ExperiencePage() {
  return (
    <>
      <p className="hero-eyebrow">Career Trajectory · Education · Proceedings</p>
      <h1>Experience</h1>
      <p className="page-intro">
        Reverse-chronological record of verified professional, academic, and open-source roles grounded in public
        ORCID and GitHub records. Private employer and client details are intentionally excluded.
      </p>

      <section aria-labelledby="career-heading">
        <h2 id="career-heading">Professional &amp; Academic Roles</h2>
        <ol className="timeline">
          {experience.map((item) => (
            <li key={`${item.role}-${item.organization}`} className="timeline-item">
              <div className="timeline-period">{item.period} · {item.focus}</div>
              <h3>{item.role} — {item.organization}</h3>
              <p style={{ margin: ".35rem 0 0", color: "var(--muted)" }}>{item.summary}</p>
              <ul>
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="section-block" aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <ol className="timeline">
          {education.map((edu) => (
            <li key={edu.degree} className="timeline-item">
              <div className="timeline-period">{edu.period}</div>
              <h3>{edu.degree}</h3>
              <p style={{ margin: ".25rem 0 0", color: "var(--muted)" }}>
                {edu.institution} · <em>{edu.source}</em>
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section-block" id="talks" aria-labelledby="talks-heading">
        <h2 id="talks-heading">Conference Proceedings &amp; Workshops</h2>
        <p className="page-intro" style={{ marginBottom: "1.25rem" }}>
          Verified proceedings contributions and authored public workshops. Entries explicitly distinguish
          proceedings authorship from invited live speaking engagements.
        </p>
        <ul className="pub-list">
          {talksAndProceedings.map((t) => (
            <li key={`${t.year}-${t.event}-${t.topic}`} className="pub-item">
              <div className="pub-meta">
                <span className="badge">{t.role}</span>
                <span>{t.year}</span>
                <span>{t.event}</span>
              </div>
              <div className="pub-title">
                {t.url.startsWith("/") ? <Link href={t.url}>{t.topic}</Link> : <a href={t.url}>{t.topic}</a>}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
