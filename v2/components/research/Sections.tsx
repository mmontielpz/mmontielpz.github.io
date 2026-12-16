import type { ReactNode } from "react";
import { mediaFor, type MediaSlot, type ResearchMedia } from "../../content/research-media";
import base from "../physical-ai/PhysicalAi.module.css";
import styles from "./Research.module.css";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className={base.section} id={id} aria-labelledby={`${id}-heading`} tabIndex={-1}>
      <h2 id={`${id}-heading`}>{title}</h2>
      {children}
    </section>
  );
}

export function MediaFigure({ media, eager }: { media: ResearchMedia; eager?: boolean }) {
  return (
    <figure className={base.photo}>
      {media.kind === "video" ? (
        <video className={styles.video} controls muted playsInline preload="none" poster={media.poster} width={media.width} height={media.height} aria-label={media.label}>
          <source src={media.src} type="video/mp4" />
          <a href={media.src}>Download the video</a>
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- static export of pre-sized derivatives
        <img className={styles.image} src={media.src} width={media.width} height={media.height} alt={media.alt} loading={eager ? "eager" : "lazy"} />
      )}
      <figcaption>
        {media.caption}
        {media.kind === "image" && media.fullSize && <> <a href={media.src}>Open full size<span className={styles.srOnly}>: {media.alt}</span></a></>}
      </figcaption>
    </figure>
  );
}

export function Gallery({ slot, label }: { slot: MediaSlot; label: string }) {
  const media = mediaFor(slot);
  if (media.length === 0) return null;
  return (
    <ul className={styles.gallery} aria-label={label}>
      {media.map((item) => <li key={item.src}><MediaFigure media={item} /></li>)}
    </ul>
  );
}

export function Timeline({ label, items }: { label: string; items: readonly { date: string; title: string; detail: string; scope: string }[] }) {
  return (
    <ol className={styles.timeline} aria-label={label}>
      {items.map((item) => (
        <li key={item.title}>
          <p className={styles.date}>{item.date}</p>
          <h3>{item.title}</h3>
          <p>{item.detail}</p>
          <span className="badge">{item.scope}</span>
        </li>
      ))}
    </ol>
  );
}
