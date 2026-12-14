import { pageMetadata } from "../metadata";
import Link from "next/link";
import type { CSSProperties } from "react";
import ArtifactLink from "../../components/ArtifactLink";
import ProjectMark from "../../components/ProjectMark";
import TechnologyMark from "../../components/TechnologyMark";
import { technologyMarks } from "../../content/technology";
import { projects } from "../../content/projects";

export const metadata = pageMetadata({
  title: "Work",
  description: "Open-source software, agentic engineering tools, device connectivity, computer vision research, and educational labs.",
  path: "/work/",
});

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
                    <ProjectMark project={project} />
                    <h3>
                      <Link href={`/work/${project.slug}/`}>{project.name}</Link>
                    </h3>
                  </div>
                  <span className="badge">{project.maturity}</span>
                  <p>{project.tagline}</p>
                  <ul className="tag-list">
                    {project.technologies.slice(0, 4).map((technology) => {
                      const mark = technologyMarks[technology];
                      return <li key={technology} className="technology-tag">{mark && <TechnologyMark name={mark} />}{technology}</li>;
                    })}
                  </ul>
                  <div className="card-links">
                    <Link href={`/work/${project.slug}/`}>Full Case Study</Link>
                    {project.caseStudyHref && <Link href={project.caseStudyHref}>Dedicated Deep-Dive</Link>}
                    {project.websiteUrl && <a href={project.websiteUrl}>Website</a>}
                    {project.repoUrl && <ArtifactLink href={project.repoUrl} type="repository">GitHub</ArtifactLink>}
                    {project.paperUrl && <ArtifactLink href={project.paperUrl} type="publication">{project.slug === "jetseg" ? "Preprint" : "Publication"}</ArtifactLink>}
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
