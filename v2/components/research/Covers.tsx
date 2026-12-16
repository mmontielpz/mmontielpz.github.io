import { mediaFor } from "../../content/research-media";
import base from "../physical-ai/PhysicalAi.module.css";
import styles from "./Research.module.css";
import { MediaFigure } from "./Sections";

function VehicleConcept({ id }: { id: string }) {
  return (
    <figure className={base.cover}>
      <svg viewBox="0 0 520 300" role="img" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`}>
        <title id={`${id}-title`}>Conceptual scale vehicle on a test track</title>
        <desc id={`${id}-description`}>A schematic model car on a two-lane track, with a LiDAR scan around it and a camera field of view ahead.</desc>
        <path className={styles.line} d="M20 270 C150 250 190 120 500 96 M20 190 C110 170 190 66 500 40" />
        <path className={styles.dashed} d="M20 230 C140 214 190 92 500 68" />
        <circle className={styles.dashed} cx="190" cy="170" r="66" />
        <circle className={styles.faint} cx="190" cy="170" r="98" />
        <path className={styles.field} d="M224 148 366 66 392 138Z" />
        <g transform="rotate(-30 190 170)">
          <rect className={styles.body} x="142" y="146" width="96" height="48" rx="12" />
          <path className={styles.line} d="M156 140h20m34 0h20M156 200h20m34 0h20M206 152v36" />
          <circle className={styles.body} cx="184" cy="170" r="11" />
        </g>
        <g className={styles.labels}>
          <text x="40" y="52">LiDAR · camera</text>
          <text x="330" y="262">1:10 scale</text>
        </g>
      </svg>
      <figcaption>Conceptual platform illustration</figcaption>
    </figure>
  );
}

// IEEE Access 2021, Table 7. S1: SSD MobileNet v1 FPN. S2: SSD ResNet50 v1 FPN.
const latency = [
  { hardware: "CPU", values: [1440.94, 2495.31] },
  { hardware: "GPU", values: [70.63, 86.56] },
  { hardware: "TPU", values: [4.38, 6.25] },
];
const ticks = [1, 10, 100, 1000, 10000];
const position = (value: number) => `${(Math.log10(value) / 4) * 100}%`;
const format = (value: number) => value.toLocaleString("en-US", { minimumFractionDigits: 2 });

function LatencyChart({ id }: { id: string }) {
  return (
    <figure className={base.cover} aria-labelledby={`${id}-title`}>
      <div className={styles.chart}>
        <p className={styles.chartTitle} id={`${id}-title`}>Inference latency by hardware</p>
        <p className={styles.legend}><span><i className={styles.s1} />MobileNet v1</span><span><i className={styles.s2} />ResNet50 v1</span></p>
        <ul>
          {latency.map(({ hardware, values }) => (
            <li key={hardware}>
              <span className={styles.hardware}>{hardware}</span>
              <span className={styles.track} aria-hidden="true">
                {values.map((value, index) => <i key={value} className={index ? styles.s2 : styles.s1} style={{ left: position(value) }} />)}
              </span>
              <span className={styles.values}>MobileNet {format(values[0])} ms · ResNet50 {format(values[1])} ms</span>
            </li>
          ))}
        </ul>
        <div className={styles.axis} aria-hidden="true">{ticks.map((tick) => <span key={tick} style={{ left: position(tick) }}>{tick.toLocaleString("en-US")}</span>)}</div>
        <p className={styles.axisLabel}>Milliseconds, logarithmic scale · lower is faster</p>
      </div>
      <figcaption>SSD detectors with FPN. Data: Table 7, Lopez-Montiel et al., IEEE Access 9, 2021.</figcaption>
    </figure>
  );
}

export function AutonomoCover({ id, eager }: { id: string; eager?: boolean }) {
  const [photo] = mediaFor("autonomoCover");
  return photo ? <MediaFigure media={photo} eager={eager} /> : <VehicleConcept id={id} />;
}

export function DoctoralCover({ id, eager }: { id: string; eager?: boolean }) {
  const [photo] = mediaFor("doctoralCover");
  return photo ? <MediaFigure media={photo} eager={eager} /> : <LatencyChart id={id} />;
}
