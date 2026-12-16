import { Cpu, Gpu, Grid3x3 } from "lucide-react";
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

// IEEE Access 2021, Table 7 (latency) and Table 6 (devices). Speedups are CPU latency / TPU latency.
const hardware = [
  { name: "CPU", device: "AMD Ryzen 5 3600", icon: Cpu, mobileNet: "1,440.94", resNet: "2,495.31" },
  { name: "GPU", device: "RTX 2060 SUPER", icon: Gpu, mobileNet: "70.63", resNet: "86.56" },
  { name: "TPU", device: "Cloud TPU v2-8", icon: Grid3x3, mobileNet: "4.38", resNet: "6.25" },
];
const speedups = [{ model: "MobileNet v1", factor: 329 }, { model: "ResNet50 v1", factor: 399 }];

function HardwareBenchmark({ id }: { id: string }) {
  return (
    <figure className={base.cover} aria-labelledby={`${id}-title`}>
      <div className={styles.bench}>
        <p className={styles.benchTitle} id={`${id}-title`}>Inference latency by hardware</p>
        <ul className={styles.devices} aria-label="Published inference latency">
          {hardware.map(({ name, device, icon: Icon, mobileNet, resNet }) => (
            <li key={name}>
              <Icon size={28} aria-hidden="true" />
              <p className={styles.device}><strong>{name}</strong><span>{device}</span></p>
              <dl>
                <div><dt>MobileNet v1</dt><dd>{mobileNet} <span>ms</span></dd></div>
                <div><dt>ResNet50 v1</dt><dd>{resNet} <span>ms</span></dd></div>
              </dl>
            </li>
          ))}
        </ul>
        <div className={styles.speedups}>
          <p>CPU to TPU speedup</p>
          <ul>{speedups.map(({ model, factor }) => <li key={model}><strong>≈{factor}×</strong> <span>{model}</span></li>)}</ul>
        </div>
      </div>
      <figcaption>
        SSD detectors with FPN, Table 7. Cloud TPU is a cloud service, not an embedded target. Research benchmark, not real-time driving validation.
      </figcaption>
    </figure>
  );
}

export function AutonomoCover({ id, eager }: { id: string; eager?: boolean }) {
  const [photo] = mediaFor("autonomoCover");
  return photo ? <MediaFigure media={photo} eager={eager} /> : <VehicleConcept id={id} />;
}

export function DoctoralCover({ id }: { id: string }) {
  return <HardwareBenchmark id={id} />;
}
