import { ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import { mediaFor, type MediaSlot, type ResearchMedia } from "../../content/research-media";
import EngineeringIcon, { type EngineeringIconName } from "../physical-ai/EngineeringIcon";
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
  const mobileHero = media.kind === "image" && eager ? media.mobileAvifSrc : undefined;
  const image = media.kind === "image" ? (
    // eslint-disable-next-line @next/next/no-img-element -- static export of pre-sized derivatives
    <img className={styles.image} src={media.src} width={media.width} height={media.height} alt={media.alt} loading={eager ? "eager" : "lazy"} fetchPriority={mobileHero ? "high" : undefined} />
  ) : null;
  return (
    <figure className={base.photo}>
      {media.kind === "video" ? (
        <video className={styles.video} controls muted playsInline preload="none" poster={media.poster} width={media.width} height={media.height} aria-label={media.label}>
          <source src={media.src} type="video/mp4" />
          <a href={media.src}>Download the video</a>
        </video>
      ) : mobileHero ? (
        <picture>
          <source media="(max-width: 650px)" type="image/avif" srcSet={mobileHero} />
          {image}
        </picture>
      ) : image}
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

export function Timeline({ label, items }: { label: string; items: readonly { date: string; title: string; detail: string; scope: string; links?: readonly { href: string; label: string }[] }[] }) {
  return (
    <ol className={styles.timeline} aria-label={label}>
      {items.map((item) => (
        <li key={item.title}>
          <p className={styles.date}>{item.date}</p>
          <h3>{item.title}</h3>
          <p>{item.detail}</p>
          <span className="badge">{item.scope}</span>
          {item.links && <p className={styles.links}>{item.links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</p>}
        </li>
      ))}
    </ol>
  );
}

export function RecordCards({ label, records }: { label: string; records: readonly { date: string; dateTime: string; type: string; title: string; detail: string; href?: string }[] }) {
  return (
    <ul className={styles.records} aria-label={label}>
      {records.map((record) => (
        <li key={`${record.dateTime}-${record.title}`}>
          <p className={styles.date}><time dateTime={record.dateTime}>{record.date}</time> · {record.type}</p>
          <h3>{record.title}</h3>
          <p>{record.detail}</p>
          {record.href && <a href={record.href}>Source<span className={styles.srOnly}> for {record.title}</span> <ExternalLink size={13} aria-hidden="true" /></a>}
        </li>
      ))}
    </ul>
  );
}

export function Contributions({ items }: { items: readonly { title: string; detail: string; icon: EngineeringIconName }[] }) {
  return (
    <ul className={`${base.engineeringCards} ${base.contributions}`}>
      {items.map(({ title, detail, icon }) => (
        <li key={title}>
          <span className={base.cardIcon}><EngineeringIcon name={icon} size={25} /></span>
          <h3>{title}</h3>
          <p>{detail}</p>
        </li>
      ))}
    </ul>
  );
}

export function Technologies({ items, secondary }: {
  items: readonly { name: string; detail: string; icon: EngineeringIconName; brand?: `/brands/${string}.svg` }[];
  secondary: { label: string; names: readonly string[] };
}) {
  return (
    <div className={styles.wide}>
      <ul className={styles.tech} aria-label="Technologies used">
        {items.map((item) => (
          <li key={item.name}>
            <span className={styles.techMark} aria-hidden="true">
              {item.brand
                // eslint-disable-next-line @next/next/no-img-element -- local SVG mark
                ? <img src={item.brand} alt="" width={26} height={26} style={{ objectFit: "contain" }} />
                : <EngineeringIcon name={item.icon} size={24} />}
            </span>
            <h3>{item.name}</h3>
            <p>{item.detail}</p>
          </li>
        ))}
      </ul>
      <p className={styles.techCredits}>
        Python is a trademark of the Python Software Foundation. TensorFlow, the TensorFlow logo and any related marks are trademarks of Google Inc.
        Linux is a registered trademark of Linus Torvalds. Tux by Larry Ewing (lewing@isc.tamu.edu) and The GIMP, vector by Simon Budig and Garrett LeSage.
        Marks identify tools used and imply no endorsement.
      </p>
      <div className={styles.architectures}>
        <p id="architecture-list">{secondary.label}</p>
        <ul className="tag-list" aria-labelledby="architecture-list">
          {secondary.names.map((name) => <li key={name}>{name}</li>)}
        </ul>
      </div>
    </div>
  );
}

// Each scene `name.webp` has a matching enlarged crop `name-sign.webp`.
export function Detections() {
  const items = mediaFor("doctoralDetections").filter((item) => item.kind === "image");
  // Without cleared images, point to the figure in the article instead.
  if (items.length === 0) {
    return (
      <Section id="detections" title="Traffic Sign Detection Examples">
        <div className={base.copy}>
          <p>
            Selected detections with bounding boxes and confidence scores appear in{" "}
            <a href="https://doi.org/10.1109/ACCESS.2021.3097969">Figure 21 of the IEEE Access article</a> (Lopez-Montiel et al., 2021).
          </p>
        </div>
      </Section>
    );
  }
  return (
    <Section id="detections" title="Traffic Sign Detection Examples">
      <ul className={styles.detectionCards} aria-label="Detection examples">
        {items.map((item) => (
          <li key={item.src}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export of pre-sized derivatives */}
            <img className={styles.image} src={item.src} width={item.width} height={item.height} alt={item.alt} loading="lazy" />
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element -- static export of pre-sized derivatives */}
              <img src={item.src.replace(".webp", "-sign.webp")} width={240} height={240} alt={`Enlarged crop: ${item.caption}`} loading="lazy" />
              <p>{item.caption}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className={styles.detectionNote}>
        Selected best detections from Figure 21 of Lopez-Montiel et al., IEEE Access 9, 2021 (CC BY 4.0), on road photographs from the LISA dataset.
        Panels cropped from a low-resolution page render; sign crops enlarged. Boxes and scores are as published.
      </p>
    </Section>
  );
}
