import styles from "./PhysicalAi.module.css";

export default function ConceptCover({ id }: { id: string }) {
  return (
    <figure className={styles.cover}>
      <svg viewBox="0 0 520 300" role="img" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`}>
        <title id={`${id}-title`}>Conceptual pick-and-place workspace</title>
        <desc id={`${id}-description`}>A camera observes an object in the workspace next to a schematic arm and gripper. A dashed arrow shows an intended move to a placement area.</desc>
        <defs>
          <pattern id={`${id}-grid`} width="22" height="22" patternUnits="userSpaceOnUse">
            <path className={styles.coverGrid} d="M 22 0 H 0 V 22" />
          </pattern>
          <marker id={`${id}-arrow`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path className={styles.arrow} d="m1 1 6 3-6 3" />
          </marker>
        </defs>
        <rect width="520" height="300" fill={`url(#${id}-grid)`} />
        <path className={styles.coverCameraField} d="M137 83 154 75 268 205 220 205Z" />
        <path className={styles.coverGround} d="M35 246H486 M35 253H486" />
        <path className={styles.coverSight} d="M137 83 220 205 M154 75 268 205" />
        <path className={styles.coverSight} d="M250 207 C288 157 337 153 351 213" markerEnd={`url(#${id}-arrow)`} />
        <g className={styles.coverMachine}>
          <path d="m102 76 34-19 14 25-34 19z m39-13 17-2 9 16-15 12 M115 94l-14 25H62V77h38" />
          <path d="M385 245v-16h86v16m-68-16v-17h50v17m-33-18-42-94 86-44 19 29-68 36 36 73" />
          <path d="m377 115-92-28-41 58 22 15 31-39 101 26" />
          <path d="m244 145-12 20 23 14 11-19m-34 5-12 16 8 14m27-16-5 17-10 3" />
          <circle cx="399" cy="125" r="14" />
          <circle cx="399" cy="125" r="4" />
          <circle cx="465" cy="96" r="8" />
          <circle cx="425" cy="208" r="11" />
        </g>
        <g className={styles.coverObject}>
          <rect className={styles.coverPick} x="224" y="213" width="29" height="32" rx="2" />
          <path d="M216 217v-11h12m21 0h12v11m-45 15v10m45-10v10" />
          <path d="M323 244v-18h62v18" strokeDasharray="4 5" />
        </g>
        <g className={styles.coverLabels}>
          <text x="62" y="52">Camera</text>
          <text x="183" y="275">Pick area</text>
          <text x="321" y="275">Place area</text>
        </g>
      </svg>
      <figcaption>Conceptual workspace illustration</figcaption>
    </figure>
  );
}
