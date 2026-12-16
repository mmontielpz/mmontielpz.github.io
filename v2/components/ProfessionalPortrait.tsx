import Image from "next/image";
import styles from "./ProfessionalPortrait.module.css";
import { portrait } from "../content/portrait";

export default function ProfessionalPortrait() {
  return (
    <div className={styles.frame} data-professional-portrait>
      <Image src={portrait.src} alt={portrait.alt} width={portrait.size} height={portrait.size} unoptimized />
    </div>
  );
}
