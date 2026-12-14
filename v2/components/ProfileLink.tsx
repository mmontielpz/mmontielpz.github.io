import { site } from "../content/site";
import TechnologyMark, { type MarkName } from "./TechnologyMark";
import styles from "./PortfolioMarks.module.css";

const marks: Partial<Record<(typeof site.profiles)[number]["label"], MarkName>> = {
  GitHub: "github",
  LinkedIn: "linkedin",
  ORCID: "orcid",
  "Google Scholar": "googlescholar",
};

export default function ProfileLink({ profile }: { profile: (typeof site.profiles)[number] }) {
  const mark = marks[profile.label];
  return (
    <a className={styles.profileLink} href={profile.href}>
      {mark && <TechnologyMark name={mark} />}
      {profile.label}
    </a>
  );
}
