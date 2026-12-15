import Image from "next/image";
import { physicalAiMedia, type ProjectImage } from "../../content/physical-ai-media";
import ConceptCover from "./ConceptCover";
import styles from "./PhysicalAi.module.css";

function ProjectPicture({ image, eager }: { image: ProjectImage; eager?: boolean }) {
  return (
    <picture>
      {image.compactSrc && <source media="(max-width: 650px)" srcSet={image.compactSrc} />}
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={eager ? "eager" : "lazy"}
        unoptimized
      />
    </picture>
  );
}

export function ProjectPhoto({ image, eager }: { image: ProjectImage; eager?: boolean }) {
  return (
    <figure className={styles.photo}>
      <ProjectPicture image={image} eager={eager} />
      <figcaption>{image.caption}</figcaption>
    </figure>
  );
}

export function ProjectCover({ id, eager }: { id: string; eager?: boolean }) {
  return physicalAiMedia.cover
    ? <ProjectPhoto image={physicalAiMedia.cover} eager={eager} />
    : <ConceptCover id={id} />;
}

export function MediaGallery({ id, title, images }: { id: string; title: string; images: readonly ProjectImage[] }) {
  if (images.length === 0) return null;
  return (
    <section className={styles.section} aria-labelledby={`${id}-heading`} id={id}>
      <h2 id={`${id}-heading`}>{title}</h2>
      <div className={styles.gallery}>
        {images.map((image) => <ProjectPhoto key={image.src} image={image} />)}
      </div>
    </section>
  );
}
