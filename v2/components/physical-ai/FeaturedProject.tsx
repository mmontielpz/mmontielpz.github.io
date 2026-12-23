import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { physicalAiProject, physicalAiWalkthrough } from "../../content/physical-ai";
import { ProjectCover } from "./ProjectMedia";
import styles from "./PhysicalAi.module.css";

export default function FeaturedProject({ placement }: { placement: "home" | "work" }) {
  const project = physicalAiProject;
  const path = `/work/${project.slug}/`;
  return (
    <article className={`card ${styles.feature}`}>
      <div>
        <p className={styles.featureMeta}>{placement === "home" && `${project.domain} · `}{project.industry.organization} · {project.industry.year}</p>
        <h3><Link href={path}>{project.name}</Link></h3>
        <p className={styles.featureRole}>{project.role} <span className="badge">{project.maturity}</span></p>
        <p className={styles.featureSummary}>{project.tagline}</p>
        <ul className="tag-list" aria-label={`${project.name} technologies`}>
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className={styles.featureActions}>
          <Link className="button button-secondary" href={path}>
            {placement === "home" ? "Read case study" : "Full Case Study"} <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {placement === "home" && <Link href={`${path}#walkthrough`}>Watch walkthrough · {physicalAiWalkthrough.duration}</Link>}
          {placement === "work" && <Link href={`${path}#demonstration`}>Project demonstration</Link>}
        </div>
      </div>
      <ProjectCover id={`physical-ai-${placement}`} />
    </article>
  );
}
