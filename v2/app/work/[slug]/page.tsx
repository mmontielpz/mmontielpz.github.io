import type { Metadata } from "next";
import { pageMetadata } from "../../metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArtifactLink from "../../../components/ArtifactLink";
import CaseStudy from "../../../components/physical-ai/CaseStudy";
import { physicalAiProject } from "../../../content/physical-ai";
import AutonomoCaseStudy from "../../../components/research/AutonomoCaseStudy";
import { autonomoMini } from "../../../content/autonomo-mini";
import { trafficSignResearch } from "../../../content/traffic-sign-research";
import ProjectMark from "../../../components/ProjectMark";
import { getProjectBySlug, projects, researchPage } from "../../../content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return pageMetadata({
    title: `${project.name} — ${slug === autonomoMini.slug ? "Autonomous Driving Research" : "Case Study"}`,
    description: project.tagline,
    path: `/work/${project.slug}/`,
    canonical: researchPage(project),
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  if (slug === physicalAiProject.slug) return <CaseStudy project={physicalAiProject} />;
  if (slug === autonomoMini.slug) return <AutonomoCaseStudy />;

  return (
    <article className="prose">
      <p className="hero-eyebrow">
        <Link href="/work/">← Back to Work</Link> · {project.domain}
      </p>
      <div className="card-title-row" style={{ marginBottom: ".75rem" }}>
        <ProjectMark project={project} size={36} />
        <h1 style={{ margin: 0 }}>{project.name}</h1>
      </div>
      <p className="page-intro">{project.tagline}</p>

      <div className="card-links" style={{ marginBottom: "1.5rem" }}>
        <span className="badge">{project.maturity}</span>
        {project.repoUrl && <ArtifactLink href={project.repoUrl} type="repository">GitHub Repository</ArtifactLink>}
        {project.websiteUrl && <a href={project.websiteUrl}>Documentation Website ↗</a>}
        {project.paperUrl && <ArtifactLink href={project.paperUrl} type="publication">{project.slug === "jetseg" ? "Preprint" : "Publication"}</ArtifactLink>}
        {project.caseStudyHref && <Link href={project.caseStudyHref}>Dedicated Deep-Dive →</Link>}
      </div>

      {project.domain === "Efficient Computer Vision" && (
        <p>Related doctoral research: <Link href={trafficSignResearch.path}>{trafficSignResearch.name}</Link>.</p>
      )}

      <h2>Problem &amp; Motivation</h2>
      <p>{project.problem}</p>
      <p>{project.motivation}</p>

      <h2>Role &amp; Individual Contribution</h2>
      <p>{project.role}</p>

      <h2>Architecture &amp; Technology</h2>
      <p>{project.architecture}</p>
      <ul className="tag-list">
        {project.technologies.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <h2>Key Engineering Decisions</h2>
      <ul>
        {project.decisions.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      {project.resultsAndLimitations.length > 0 && (
        <>
          <h2>Verified Results &amp; Limitations</h2>
          <ul>
            {project.resultsAndLimitations.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}
