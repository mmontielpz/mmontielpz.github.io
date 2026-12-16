import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { autonomoMini } from "../../content/autonomo-mini";
import { trafficSignResearch } from "../../content/traffic-sign-research";
import base from "../physical-ai/PhysicalAi.module.css";
import { AutonomoCover, DoctoralCover } from "./Covers";

const features = {
  autonomo: {
    path: `/work/${autonomoMini.slug}/`,
    name: autonomoMini.name,
    meta: "CITEDI-IPN · 2017–2020",
    badge: "Institutional R&D",
    summary: autonomoMini.tagline,
    technologies: autonomoMini.technologies,
    Cover: AutonomoCover,
  },
  doctoral: {
    path: trafficSignResearch.path,
    name: trafficSignResearch.name,
    meta: "CITEDI-IPN · 2020–2023",
    badge: "Doctoral Research",
    summary: trafficSignResearch.tagline,
    technologies: trafficSignResearch.technologies.slice(0, 5),
    Cover: DoctoralCover,
  },
} as const;

export default function ResearchFeature({ project }: { project: keyof typeof features }) {
  const { path, name, meta, badge, summary, technologies, Cover } = features[project];
  return (
    <article className={`card ${base.feature}`}>
      <div>
        <p className={base.featureMeta}>{meta}</p>
        <h3><Link href={path}>{name}</Link></h3>
        <p className={base.featureRole}><span className="badge">{badge}</span></p>
        <p className={base.featureSummary}>{summary}</p>
        <ul className="tag-list" aria-label={`${name} technologies`}>
          {technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className={base.featureActions}>
          <Link className="button button-secondary" href={path}>Full Case Study <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
      <Cover id={`${project}-feature`} />
    </article>
  );
}
