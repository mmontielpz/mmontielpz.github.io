import Image from "next/image";
import styles from "./PortfolioMarks.module.css";

export type MarkName = "github" | "python" | "pytorch" | "numpy" | "git" | "githubactions" | "docker" | "copilot" | "linkedin" | "orcid" | "googlescholar";

const darkMarks = new Set<MarkName>(["git", "githubactions", "docker", "copilot", "linkedin", "googlescholar"]);

// A visible label supplies the accessible name for every mark.
export default function TechnologyMark({ name }: { name: MarkName }) {
  const tone = name === "github" ? styles.whiteMark : darkMarks.has(name) ? styles.blackMark : "";
  return <Image className={`${styles.technologyMark} ${tone}`} src={`/brands/${name}.svg`} alt="" aria-hidden="true" width={20} height={24} unoptimized />;
}
