import { pageMetadata } from "../metadata";
import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import ArtifactLink from "../../components/ArtifactLink";
import FeaturedProject from "../../components/physical-ai/FeaturedProject";
import { physicalAiProject } from "../../content/physical-ai";
import ProjectMark from "../../components/ProjectMark";
import ResearchFeature from "../../components/research/Features";
import { autonomoMini } from "../../content/autonomo-mini";
import TechnologyMark from "../../components/TechnologyMark";
import { technologyMarks } from "../../content/technology";
import { projects } from "../../content/projects";

export const metadata = pageMetadata({
  title: "Work",
  description: "Physical AI industry work, institutional and doctoral research in autonomous systems, open-source agentic tools, computer vision, and educational labs.",
  path: "/work/",
});

const domains = [
  "Industry Engineering Project",
  "Institutional & Doctoral Research",
  "Agentic Systems",
  "Developer & Device Tools",
  "Efficient Computer Vision",
  "Education & Applied ML",
] as const;

export default function WorkPage() {
  return (
    <>
      <p className="hero-eyebrow">Industry, Open Source &amp; Research</p>
      <h1>Work</h1>
      <p className="page-intro">
        Industry prototypes, open-source software, research implementations, and educational labs organized by domain and maturity.
      </p>

      {domains.map((domain) => {
        const items = projects.filter((p) => p.domain === domain);
        const headingId = `domain-${domain.toLowerCase().replaceAll(/[^a-z]+/g, "-")}`;
        return (
          <section key={domain} className="section-block" aria-labelledby={headingId}>
            <h2 id={headingId}>{domain}</h2>
            <div className="card-grid">
              {items.map((project) => project.slug === physicalAiProject.slug ? (
                <FeaturedProject key={project.slug} placement="work" />
              ) : project.slug === autonomoMini.slug ? (
                <Fragment key={project.slug}>
                  <ResearchFeature project="autonomo" />
                  <ResearchFeature project="doctoral" />
                </Fragment>
              ) : (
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
                  {project.industry && <p>{project.role} · {project.industry.organization} · {project.industry.year}</p>}
                  <p>{project.tagline}</p>
                  <ul className="tag-list">
                    {project.technologies.slice(0, 4).map((technology) => {
                      const mark = technologyMarks[technology];
                      return <li key={technology} className="technology-tag">{mark && <TechnologyMark name={mark} />}{technology}</li>;
                    })}
                  </ul>
                  <div className="card-links">
                    <Link href={`/work/${project.slug}/`}>Full Case Study</Link>
                    {project.industry && <Link href={`/work/${project.slug}/#demonstration`}>Project demonstration</Link>}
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
