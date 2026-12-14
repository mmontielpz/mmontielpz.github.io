import type { ReactNode } from "react";
import { FileText } from "lucide-react";
import TechnologyMark from "./TechnologyMark";
import styles from "./PortfolioMarks.module.css";

export default function ArtifactLink({ href, type, children }: {
  href: string;
  type: "repository" | "publication";
  children: ReactNode;
}) {
  return (
    <a className={styles.artifactLink} href={href}>
      {type === "repository" ? <TechnologyMark name="github" /> : <FileText size={16} aria-hidden="true" />}
      {children}
    </a>
  );
}
