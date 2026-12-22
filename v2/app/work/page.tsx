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
import { projects, type ProjectEntry } from "../../content/projects";

export const metadata = pageMetadata({
  title: "Work",
  description: "Tiered portfolio spanning flagship ML research and applied AI systems, independent engineering tools, and institutional research and education archives.",
  path: "/work/",
});

const tiers = [
  {
    id: "tier-flagship",
    title: "Tier I — Flagship Contributions",
    intro: "Peer-reviewed ML research, industry Physical AI prototyping, and flagship open-source agentic engineering.",
    slugs: [physicalAiProject.slug, "egenet", "jetseg", "kuwaken"],
  },
  {
    id: "tier-independent",
    title: "Tier II — Independent Engineering",
    intro: "Open-source developer, research, and device connectivity tools with explicit maturity boundaries.",
    slugs: ["jack", "tako", "karasu"],
  },
  {
    id: "tier-archive",
    title: "Tier III — Research & Education Archive",
    intro: "Institutional autonomous-vehicle R&D, doctoral detection research, and educational engineering labs.",
    slugs: [autonomoMini.slug, "mle-fundamentals-lab", "aica005-django-agent-workshop"],
  },
] as const;

function ProjectCard({ project }: { project: ProjectEntry }) {
  return (
    <article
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
  );
}

export default function WorkPage() {
  return (
    <>
      <p className="hero-eyebrow">Industry, Open Source &amp; Research</p>
      <h1>Work</h1>
      <p className="page-intro">
        Flagship research and applied AI systems, independent engineering tools, and educational archives organized by evidence tier and maturity.
      </p>

      {tiers.map((tier) => {
        const items = tier.slugs.flatMap((slug) => {
          const project = projects.find((entry) => entry.slug === slug);
          return project ? [project] : [];
        });
        return (
          <section key={tier.id} className="section-block" aria-labelledby={tier.id}>
            <h2 id={tier.id}>{tier.title}</h2>
            <p className="page-intro" style={{ marginBottom: "1.25rem" }}>{tier.intro}</p>
            <div className="card-grid">
              {items.map((project) => project.slug === physicalAiProject.slug ? (
                <FeaturedProject key={project.slug} placement="work" />
              ) : project.slug === autonomoMini.slug ? (
                <Fragment key={project.slug}>
                  <ResearchFeature project="autonomo" />
                  <ResearchFeature project="doctoral" />
                </Fragment>
              ) : (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
