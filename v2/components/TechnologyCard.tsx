import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./TechnologyCard.module.css";

type BrandMark = {
  src: `/brands/${string}.svg`;
  darkSrc?: BrandMark["src"];
  width: number;
  height: number;
};

type TechnologyCardProps = {
  name: string;
  status: string;
  detail: string;
  icon: ReactNode;
  brand?: BrandMark;
  documentation?: string;
};

export default function TechnologyCard({ name, status, detail, icon, brand, documentation }: TechnologyCardProps) {
  return (
    <li className={styles.card}>
      <div className={styles.header}>
        {brand ? (
          <span className={styles.brand} aria-hidden="true">
            <Image className={brand.darkSrc ? styles.lightMark : undefined} src={brand.src} alt="" width={brand.width} height={brand.height} unoptimized />
            {brand.darkSrc && (
              <Image className={styles.darkMark} src={brand.darkSrc} alt="" width={brand.width} height={brand.height} unoptimized />
            )}
          </span>
        ) : (
          <span className={styles.icon} aria-hidden="true">{icon}</span>
        )}
        <div className={styles.identity}>
          <h3>{name}</h3>
          <span className="badge">{status}</span>
        </div>
      </div>
      <p>{detail}</p>
      {documentation && (
        <a className={styles.documentation} href={documentation} aria-label={`${name} official documentation`}>
          Documentation <ExternalLink size={13} aria-hidden="true" />
        </a>
      )}
    </li>
  );
}
