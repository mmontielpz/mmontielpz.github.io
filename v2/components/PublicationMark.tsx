import { BookOpen } from "lucide-react";
import styles from "./PublicationMark.module.css";

// Typography identifies the publication; this is not a publisher logo or endorsement.
export default function PublicationMark({ journal, publisher, type, year }: { journal: string; publisher: string; type: string; year: string }) {
  return <div className={styles.mark} data-publication-mark>
    <span className={styles.glyph} aria-hidden="true" data-publication-glyph="generic-book"><BookOpen size={24} /></span>
    <div><strong>{journal}</strong><span>Published by {publisher}</span><small>{type} · {year}</small></div>
  </div>;
}
