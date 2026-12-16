import Link from "next/link";
import { egenetPublication, jetsegPublication, publicationByDoi } from "../../content/publications";
import styles from "./Editorial.module.css";

/** A compact pointer to the later, separate research. Deliberately text only. */
export default function ResearchEvolution() {
  const access = publicationByDoi("10.1109/ACCESS.2021.3097969");
  const chapter = publicationByDoi("10.1007/978-3-030-58728-4_5");

  const stages = [
    {
      task: "Detection · 2020–2023",
      title: "Traffic-sign detection",
      detail: "Doctoral research, a separate program from the vehicle work, on detectors under embedded hardware limits.",
      links: [{ href: "/research/traffic-sign-detection/", label: "Doctoral case study" }, { href: access.url, label: `${access.venue}, 2021` }, { href: chapter.url, label: "Springer chapter, 2020" }],
    },
    {
      task: "Classification",
      title: "EGENet",
      detail: "Developed during the doctorate. Journal article published December 2025, after the doctorate.",
      links: [{ href: "/research/egenet/", label: "EGENet case study" }, { href: egenetPublication.url, label: egenetPublication.venue }],
    },
    {
      task: "Semantic segmentation",
      title: "JetSeg",
      detail: "A related study of road-scene segmentation for embedded GPUs, released as a preprint in May 2023.",
      links: [{ href: "/research/jetseg/", label: "JetSeg case study" }, { href: jetsegPublication.url, label: `${jetsegPublication.venue} preprint` }],
    },
  ];

  return (
    <ul className={styles.evolution} aria-label="Research evolution">
      {stages.map((stage) => (
        <li key={stage.title}>
          <p className={styles.task}>{stage.task}</p>
          <h3>{stage.title}</h3>
          <p>{stage.detail}</p>
          <p className={styles.links}>
            {stage.links.map((link) => link.href.startsWith("/") ? <Link key={link.href} href={link.href}>{link.label}</Link> : <a key={link.href} href={link.href}>{link.label}</a>)}
          </p>
        </li>
      ))}
    </ul>
  );
}
