import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { education, experience } from "../content/experience";
import { projects } from "../content/projects";
import { publications } from "../content/publications";
import { services } from "../content/services";
import { site } from "../content/site";
import { migratedArticles } from "../content/writing";

export const metadata: Metadata = {
  title: { absolute: `${site.headline} | ${site.name}` },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);
  const featuredPubs = publications.filter((p) => p.featured);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-eyebrow">{site.subheadline}</p>
          <h1 id="hero-title">
            From Research to{" "}
            <br />
            <span>Real-World AI Systems.</span>
          </h1>
          <p className="hero-introduction">
            I’m <strong>{site.name}</strong> — AI Engineering Leader, Applied Researcher (Ph.D. in Digital Systems,
            IPN), and open-source builder.
          </p>
          <p className="hero-value">
            I study efficient machine learning, computer vision, and agentic engineering — and build verifiable
            open-source tools and production AI systems grounded in evidence.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/work/">
              Explore Work <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-secondary" href="/research/">
              Research &amp; Papers <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button-secondary" href="/contact/">
              Contact <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="hero-profiles" aria-label="Professional profiles">
            {site.profiles.slice(0, 4).map((p) => (
              <li key={p.href}>
                <a href={p.href}>{p.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-trajectory" aria-hidden="true">
          <svg viewBox="0 0 440 440" fill="none" focusable="false">
            <defs>
              <pattern id="trajectory-grid" width="44" height="44" patternUnits="userSpaceOnUse">
                <path d="M44 0H0V44" stroke="currentColor" strokeOpacity=".1" />
              </pattern>
            </defs>
            <rect x="22" y="22" width="396" height="396" fill="url(#trajectory-grid)" />
            <path d="M22 220H418M220 22V418" stroke="currentColor" strokeOpacity=".16" />
            <path d="M44 44H68M44 44V68M372 396H396V372" stroke="currentColor" strokeOpacity=".45" />
            <path d="M88 330V242H176V198H286V110H352" className="trajectory-path" />
            <path d="M88 330L176 242L286 198L352 110" stroke="currentColor" strokeOpacity=".16" strokeDasharray="3 7" />
            {[[88, 330], [176, 242], [286, 198], [352, 110]].map(([x, y]) => (
              <g key={x}>
                <circle cx={x} cy={y} r="12" className="trajectory-ring" />
                <circle cx={x} cy={y} r="3" className="trajectory-node" />
              </g>
            ))}
            <g className="trajectory-labels">
              <text x="108" y="354">Research</text>
              <text x="196" y="266">Apply</text>
              <text x="306" y="222">Build</text>
              <text x="352" y="86" textAnchor="middle">Lead &amp; Teach</text>
            </g>
          </svg>
        </div>
      </section>

      <section className="section-block" aria-labelledby="selected-work-heading">
        <div className="section-head">
          <h2 id="selected-work-heading">Selected Engineering &amp; Research Systems</h2>
          <Link href="/work/">View all {projects.length} projects →</Link>
        </div>
        <div className="card-grid">
          {featuredProjects.map((project) => (
            <article
              key={project.slug}
              className="card card-accent"
              style={{ "--card-accent": project.accent } as CSSProperties}
            >
              <div className="card-title-row">
                {project.iconSrc && (
                  <img
                    src={project.iconSrc}
                    alt={`${project.name} mark`}
                    className={`card-icon${project.iconPixelated ? " card-icon-pixel" : ""}`}
                    width={28}
                    height={28}
                  />
                )}
                <h3>
                  <Link href={`/work/${project.slug}/`}>{project.name}</Link>
                </h3>
              </div>
              <span className="badge">{project.maturity}</span>
              <p>{project.tagline}</p>
              <div className="card-links">
                <Link href={`/work/${project.slug}/`}>Case Study</Link>
                {project.websiteUrl && <a href={project.websiteUrl}>Website</a>}
                <a href={project.repoUrl}>GitHub</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" aria-labelledby="featured-research-heading">
        <div className="section-head">
          <h2 id="featured-research-heading">Featured Scientific Publications</h2>
          <Link href="/research/">All {publications.length} verified works →</Link>
        </div>
        <ul className="pub-list">
          {featuredPubs.map((pub) => (
            <li key={pub.url} className="pub-item">
              <div className="pub-meta">
                <span className="badge">{pub.type}</span>
                <span>{pub.year}</span>
                <span>{pub.venue}</span>
              </div>
              <div className="pub-title">
                <a href={pub.url}>{pub.title}</a>
              </div>
              <div className="pub-authors">{pub.authors}</div>
              {(pub.caseStudyHref || pub.repoUrl) && (
                <div className="card-links">
                  {pub.caseStudyHref && <Link href={pub.caseStudyHref}>Research Case Study</Link>}
                  {pub.repoUrl && <a href={pub.repoUrl}>Repository</a>}
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="section-block" aria-labelledby="career-snapshot-heading">
        <div className="section-head">
          <h2 id="career-snapshot-heading">Career &amp; Academic Highlights</h2>
          <Link href="/experience/">Full trajectory →</Link>
        </div>
        <div className="card-grid">
          {experience.map((item) => (
            <article key={`${item.role}-${item.organization}`} className="card">
              <div className="timeline-period">{item.period}</div>
              <h3>{item.role}</h3>
              <span className="badge">{item.organization}</span>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
        <p className="footer-note" style={{ marginTop: "1rem" }}>
          Academic credentials verified via ORCID: {education.map((e) => `${e.degree}, ${e.institution}`).join(" · ")}.
        </p>
      </section>

      <section className="section-block" aria-labelledby="teaching-writing-heading">
        <div className="section-head">
          <h2 id="teaching-writing-heading">Teaching, Workshops &amp; Technical Writing</h2>
          <Link href="/learn/">Explore Learn Hub →</Link>
        </div>
        <div className="card-grid">
          {migratedArticles.slice(0, 3).map((post) => (
            <article key={post.slug} className="card">
              <span className="badge">{post.kind} · {post.date}</span>
              <h3><Link href={post.href}>{post.title}</Link></h3>
              <p>{post.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" aria-labelledby="services-summary-heading">
        <div className="section-head">
          <h2 id="services-summary-heading">Collaboration &amp; Advisory Areas</h2>
          <Link href="/services/">Scope &amp; boundaries →</Link>
        </div>
        <div className="card-grid">
          {services.slice(0, 3).map((s) => (
            <article key={s.title} className="card">
              <h3>{s.title}</h3>
              <p>{s.problems}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
