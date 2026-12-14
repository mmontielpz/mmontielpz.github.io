import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import styles from "./ProfessionalPortrait.module.css";

const asset = "portraits/miguel-lopez.jpg";

export default function ProfessionalPortrait({ about = false }: { about?: boolean }) {
  if (!existsSync(join(process.cwd(), "public", asset))) return null;
  return (
    <div className={`${styles.frame}${about ? ` ${styles.about}` : ""}`} data-professional-portrait>
      <Image src={`/${asset}`} alt="Miguel López" fill unoptimized sizes="(max-width: 650px) 220px, 264px" />
    </div>
  );
}
