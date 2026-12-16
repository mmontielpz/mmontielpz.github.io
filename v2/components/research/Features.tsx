import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { autonomoMini } from "../../content/autonomo-mini";
import base from "../physical-ai/PhysicalAi.module.css";
import { AutonomoCover } from "./Covers";

export default function ResearchFeature() {
  const path = `/work/${autonomoMini.slug}/`;
  return (
    <article className={`card ${base.feature}`}>
      <div>
        <p className={base.featureMeta}>CITEDI-IPN · 2017–2020</p>
        <h3><Link href={path}>{autonomoMini.name}</Link></h3>
        <p className={base.featureRole}><span className="badge">Institutional R&amp;D</span></p>
        <p className={base.featureSummary}>{autonomoMini.tagline}</p>
        <ul className="tag-list" aria-label={`${autonomoMini.name} technologies`}>
          {autonomoMini.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className={base.featureActions}>
          <Link className="button button-secondary" href={path}>Full Case Study <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
      <AutonomoCover id="autonomo-feature" />
    </article>
  );
}
