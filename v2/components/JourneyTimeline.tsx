import Link from "next/link";
import { journey } from "../content/journey";
import styles from "./JourneyTimeline.module.css";

type Group = "role" | "education" | "milestone";

export default function JourneyTimeline({ compact = false, group, label = "Career milestones" }: { compact?: boolean; group?: Group; label?: string }) {
  const milestones = compact
    ? journey.filter(({ featured }) => featured)
    : journey.filter(({ kind }) => !group || (kind ?? "milestone") === group);
  return (
    <ol className={styles.timeline} aria-label={label}>
      {milestones.map(({ id, period, title, context, description, evidence }) => (
        <li key={id} id={compact ? undefined : id}>
          <p className={styles.period}>{period}</p>
          <div className={styles.entry}>
            <h3>{title}</h3>
            <p className={styles.context}>{context}</p>
            {description && <p>{description}</p>}
            {evidence.length > 0 && <ul className={styles.evidence} aria-label={`Evidence for ${title}`}>
              {evidence.map(({ label, href }) => (
                <li key={href}>{href.startsWith("/") ? <Link href={href}>{label}</Link> : <a href={href}>{label}</a>}</li>
              ))}
            </ul>}
          </div>
        </li>
      ))}
    </ol>
  );
}
