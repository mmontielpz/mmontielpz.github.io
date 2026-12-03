import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { projects } from "../../content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Open-source software, agentic engineering tools, device connectivity, computer vision research, and educational labs.",
  alternates: { canonical: "/work/" },
};

const domains = [
  "Agentic Systems",
  "Developer & Device Tools",
  "Efficient Computer Vision",
  "Education & Applied ML",
] as const;

export default function WorkPage() {
  return (
    <>
      <p className="hero-eyebrow">Open-Source Software &amp; Engineering Systems</p>
      <h1>Work</h1>
      <p className="page-intro">
        Independent technology projects, research implementations, and educational labs organized by domain and
        verified maturity. Every entry distinguishes demonstrated capabilities from experimental work.
      </p>

      {domains.map((domain) => {
        const items = projects.filter((p) => p.domain === domain);
        return (
          <section key={domain} className="section-block" aria-labelledby={`domain-${domain}`}>
            <h2 id={`domain-${domain}`}>{domain}</h2>
            <div className="card-grid">
              {items.map((project) => (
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
                  <ul className="tag-list">
                    {project.technologies.slice(0, 4).map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className="card-links">
                    <Link href={`/work/${project.slug}/`}>Full Case Study</Link>
                    {project.caseStudyHref && <Link href={project.caseStudyHref}>Dedicated Deep-Dive</Link>}
                    {project.websiteUrl && <a href={project.websiteUrl}>Website</a>}
                    <a href={project.repoUrl}>GitHub</a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
