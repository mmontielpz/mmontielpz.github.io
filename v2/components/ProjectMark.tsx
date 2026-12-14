import Image from "next/image";
import type { ProjectEntry } from "../content/projects";
import styles from "./PortfolioMarks.module.css";

export default function ProjectMark({ project, size = 32 }: {
  project: Pick<ProjectEntry, "iconSrc" | "lightIconSrc" | "iconPixelated">;
  size?: number;
}) {
  if (!project.iconSrc) return null;
  return (
    <span className={`${styles.projectMark}${project.iconPixelated ? ` ${styles.pixelMark}` : ""}`} aria-hidden="true">
      <Image className={project.lightIconSrc ? styles.darkVariant : undefined} src={project.iconSrc} alt="" width={size} height={size} loading="eager" unoptimized />
      {project.lightIconSrc && <Image className={styles.lightVariant} src={project.lightIconSrc} alt="" width={size} height={size} loading="eager" unoptimized />}
    </span>
  );
}
