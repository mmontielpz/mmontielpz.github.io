import { ArrowRight } from "lucide-react";
import styles from "./ResearchCaseStudy.module.css";

// Original schematic shapes. No dataset pixels or model predictions are used.
export default function SegmentationConcept() {
  const regions = [
    { d: "M0 0H280V120H0Z", color: "#51829b" },
    { d: "M0 32L82 51V120H0Z", color: "#9f92b9" },
    { d: "M280 20L198 51V120H280Z", color: "#9f92b9" },
    { d: "M115 62H165L220 120H60Z", color: "#799c89" },
    { d: "M127 83H152L164 102H118Z", color: "#d7b478" },
  ];
  return <figure className={styles.segmentation}>
    <div className={styles.segmentationPair}>
      <div><svg viewBox="0 0 280 120" aria-hidden="true" focusable="false">{regions.map((region) => <path key={region.d} d={region.d} fill="#1b252b" stroke="#acb6bc" strokeWidth="1.5" />)}</svg><strong>Scene structure</strong></div>
      <ArrowRight className={styles.sceneArrow} size={24} aria-hidden="true" />
      <div><svg viewBox="0 0 280 120" aria-hidden="true" focusable="false">{regions.map((region) => <path key={region.d} d={region.d} fill={region.color} />)}</svg><strong>Pixel classes</strong></div>
    </div>
    <ul className={styles.legend} aria-label="Illustrative classes">{["Sky", "Buildings", "Road", "Vehicle"].map((label, index) => <li key={label}><span style={{ background: ["#51829b", "#9f92b9", "#799c89", "#d7b478"][index] }} aria-hidden="true" />{label}</li>)}</ul>
    <figcaption>Conceptual illustration of segmentation: regions receive class labels. Not a CamVid image or JetSeg model output.</figcaption>
  </figure>;
}
