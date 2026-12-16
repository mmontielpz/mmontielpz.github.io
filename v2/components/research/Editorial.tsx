import type { ReactNode } from "react";
import { mediaFor, type MediaSlot } from "../../content/research-media";
import styles from "./Editorial.module.css";
import { MediaFigure } from "./Sections";

export function Disclosure({ title, hint, thumbnail, children }: { title: string; hint?: string; thumbnail?: string; children: ReactNode }) {
  return (
    <details className={styles.disclosure}>
      <summary>
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative thumbnail of the figure inside */}
        {thumbnail && <img src={thumbnail} alt="" />}
        <span className={styles.label}>
          <span>{title}</span>
          {hint && <small>{hint}</small>}
        </span>
      </summary>
      <div className={styles.panel}>{children}</div>
    </details>
  );
}

/** One large figure; renders nothing until the slot has cleared media. */
export function Featured({ slot }: { slot: MediaSlot }) {
  const [media] = mediaFor(slot);
  return media ? <div className={styles.featured}><MediaFigure media={media} /></div> : null;
}
