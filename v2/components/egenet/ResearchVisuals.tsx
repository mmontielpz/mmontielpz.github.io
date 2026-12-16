import { ArrowRight, Database, Monitor, Layers, Package, CircuitBoard, Scan, FileText, ExternalLink, FlaskConical } from "lucide-react";
import TechnologyMark from "../TechnologyMark";
import PublicationMark from "../PublicationMark";
import { egenet } from "../../content/egenet";
import { egenetPublication } from "../../content/publications";
import styles from "./ResearchVisuals.module.css";

// Scientific references and treatments: v2/content/egenet-visual-provenance.md.
// Entirely server-rendered. Native details provide technical inspection without new JS.
export function PublicationIdentity() {
  return <div className={styles.publicationIdentity}>
    <PublicationMark journal={egenetPublication.venue} publisher="Springer Nature" type="Original Research" year={String(egenetPublication.issueYear)} />
    <p className={styles.authorLine}>Miguel López-Montiel, Ph.D. <span>First author · research with five co-authors</span></p>
  </div>;
}

export function ExperimentalSetupHeading() {
  return <h3 className={styles.setupHeading}>Experimental setup</h3>;
}

export function ResearchRecord() {
  const publication = egenetPublication;
  return <div className={styles.researchRecord} data-research-record>
    <p className={styles.kicker}>RESEARCH RECORD</p>
    <p><span>López-Montiel, M., et al.</span> <cite>{publication.title}.</cite> <em>{publication.venue}</em> · {publication.issueYear}.</p>
    <p className={styles.recordDoi}><span>DOI</span><a href={publication.url} target="_blank" rel="noopener noreferrer">{publication.doi} <ExternalLink size={13} aria-hidden="true" /><span className={styles.srOnly}> (opens in a new tab)</span></a></p>
  </div>;
}

export function ImplementationIdentity() {
  return <div className={styles.implementationIdentity} data-implementation-identity>
    <div><TechnologyMark name="python" /><span><strong>Python</strong><small>Implementation language</small></span></div>
    <div><TechnologyMark name="pytorch" /><span><strong>PyTorch</strong><small>Model implementation · training</small></span></div>
  </div>;
}

function Sign({ kind }: { kind: "speed" | "stop" | "yield" }) {
  return <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    {kind === "speed" ? <><circle cx="50" cy="50" r="39" fill="#f4f4ef" stroke="#b94444" strokeWidth="9" /><text x="50" y="64" textAnchor="middle" fill="#151515" fontSize="40" fontWeight="700">50</text></> : kind === "stop" ? <><path d="M32 7H68L93 32V68L68 93H32L7 68V32Z" fill="#ac3c3c" stroke="#f4f4ef" strokeWidth="3" /><text x="50" y="58" textAnchor="middle" fill="#fff" fontSize="25" fontWeight="700">STOP</text></> : <path d="M9 16H91L50 88Z" fill="#f4f4ef" stroke="#b94444" strokeWidth="9" strokeLinejoin="round" />}
  </svg>;
}

export function TrafficSignDomain() {
  return <figure className={styles.domain} aria-label="Traffic-sign classification illustration" data-domain-visual>
    <p className={styles.kicker}>COMPUTER VISION / CLASSIFICATION</p>
    <div className={styles.signs}><Sign kind="speed" /><Sign kind="stop" /><Sign kind="yield" /></div>
    <div className={styles.domainPath}><span>Sign image</span><ArrowRight size={18} aria-hidden="true" /><strong>EGENet</strong><ArrowRight size={18} aria-hidden="true" /><span>Class</span></div>
    <figcaption>Illustrative traffic signs. Not dataset samples or model predictions.</figcaption>
  </figure>;
}

function FeatureVolume({ size, depth }: { size: number; depth: number }) {
  return <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    {Array.from({ length: depth }, (_, index) => <g key={index}><rect x={8 + index * 4} y={20 - index * 2} width={size} height={size} fill="#1c1c1c" fillOpacity=".8" stroke="#80baca" strokeWidth="1" />{index === depth - 1 && <path d={`M${8 + index * 4 + size / 2} ${20 - index * 2}v${size}`} stroke="#80baca" opacity=".35" />}</g>)}
  </svg>;
}

export function ArchitectureVisual() {
  const stages = [
    ["EBlock 1", "112 × 112", "12 channels", 68, 2],
    ["EBlock 2", "56 × 56", "48 channels", 54, 3],
    ["EBlock 3", "28 × 28", "96 channels", 42, 4],
    ["EBlock 4", "14 × 14", "192 channels", 30, 5],
    ["Later feature stage", "7 × 7", "384 channels", 22, 6],
  ] as const;
  return <figure className={styles.architecture} data-architecture-visual>
    <div className={styles.visualHeading}><p className={styles.kicker}>EGENET MEDIUM / FEATURE-VOLUME EVOLUTION</p><span>WEB FIG. 01 · ARCHITECTURE</span></div>
    <ol className={styles.network} aria-label="Model inference flow">
      <li className={styles.networkInput}><Sign kind="speed" /><strong>RGB input</strong><span>224 × 224 × 3</span></li>
      <li className={styles.encoder}><p className={styles.groupLabel}>EGENet stages · EBlocks / feature extraction</p><div className={styles.featureStages}>{stages.map(([name, spatial, channels, size, depth]) => <div key={name} data-feature-stage><FeatureVolume size={size} depth={depth} /><strong>{name}</strong><span>{spatial}</span><span>{channels}</span></div>)}</div><p className={styles.stageNote}>Spatial resolution decreases; channel depth increases. ADDSC operates within the nonresidual EBlocks.</p></li>
      <li className={styles.pool}><Layers size={30} aria-hidden="true" /><strong>Average pooling</strong><div className={styles.classifier}><strong>Pooling + FC</strong><span>2 × 2 × 192</span><span>Fully connected classification</span></div></li>
      <li className={styles.output}><div className={styles.classLines} aria-hidden="true"><i /><i /><i /></div><strong>Traffic-sign class</strong><span>Classifier output</span></li>
    </ol>
    <div className={styles.training}><FlaskConical size={18} aria-hidden="true" /><span><strong>Class-balanced focal loss</strong> · training only, outside the inference path</span></div>
    <details className={styles.details}>
      <summary>Inspect Medium architecture dimensions</summary>
      <dl className={styles.dimensions}>{[
        ["Input", "224 × 224 × 3"], ["EBlock 1", "112 × 112 × 12"], ["EBlock 2", "56 × 56 × 48"], ["EBlock 3", "28 × 28 × 96"], ["EBlock 4", "14 × 14 × 192"], ["Later feature stage", "7 × 7 × 384"], ["Pooling / FC", "2 × 2 × 192 → classifier"],
      ].map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
      <p>Stage dimensions follow manuscript Figure 3. EBlocks are nonresidual. The method describes later depthwise and pointwise convolution, normalization and activation before classification. Layer repetition and tensor transitions are not inferred from the schematic volumes.</p>
    </details>
    <figcaption>Website-native reconstruction of the published EGENet Medium architecture, using supplied manuscript Figure 3. Feature volumes are schematic, not to scale; drawn slices do not count layers or channels. This is not original manuscript artwork or an inference result. <a href="#evaluation-heading">Python / PyTorch implementation context ↓</a></figcaption>
  </figure>;
}

function Kernel({ axis = "square", dilated = false }: { axis?: "square" | "horizontal" | "vertical"; dilated?: boolean }) {
  return <svg viewBox="0 0 70 70" aria-hidden="true" focusable="false">{Array.from({ length: 49 }, (_, i) => {
    const x = i % 7, y = Math.floor(i / 7), positions = dilated ? [1, 3, 5] : [2, 3, 4];
    const active = axis === "horizontal" ? y === 3 && positions.includes(x) : axis === "vertical" ? x === 3 && positions.includes(y) : positions.includes(x) && positions.includes(y);
    return <rect key={i} x={3 + x * 9} y={3 + y * 9} width="7" height="7" rx="1" fill={active ? "#83c5d2" : "#2c2c2c"} />;
  })}</svg>;
}

export function ADDSCVisual() {
  const operations: { title: string; note: string; steps: { label: string; axis?: "square" | "horizontal" | "vertical"; dilated?: boolean }[] }[] = [
    { title: "Standard convolution", note: "Spatial and channel mixing together", steps: [{ label: "k × k", axis: "square" as const }] },
    { title: "Depthwise / separable", note: "Separate spatial filtering from channel mixing", steps: [{ label: "k × k depthwise", axis: "square" as const }, { label: "1 × 1 pointwise" }] },
    { title: "Asymmetric operations", note: "Factor spatial filtering into sequential axes", steps: [{ label: "1 × k depthwise", axis: "horizontal" as const }, { label: "k × 1 depthwise", axis: "vertical" as const }, { label: "1 × 1 pointwise" }] },
    { title: "ADDSC with dilation", note: "Space the asymmetric samples across a wider receptive field", steps: [{ label: "1 × k dilated", axis: "horizontal" as const, dilated: true }, { label: "k × 1 dilated", axis: "vertical" as const, dilated: true }, { label: "1 × 1 pointwise" }] },
  ];
  return <figure className={styles.addsc} data-addsc-visual>
    <p className={styles.kicker}>WEB FIG. 02 / ADDSC OPERATIONS</p>
    <h3>Inside EGENet: how ADDSC changes the convolution</h3>
    <ol className={styles.kernels} aria-label="ADDSC conceptual operations">{operations.map((operation, index) => <li key={operation.title}><span className={styles.operationIndex}>0{index + 1}</span><strong>{operation.title}</strong><div className={styles.operationChain}>{operation.steps.map((step, i) => <div key={step.label}>{step.axis ? <Kernel axis={step.axis} dilated={step.dilated} /> : <span className={styles.pointwise} aria-hidden="true">1 × 1</span>}<span>{step.label}</span>{i < operation.steps.length - 1 && <ArrowRight size={14} aria-hidden="true" />}</div>)}</div><span>{operation.note}</span></li>)}</ol>
    <p className={styles.note}>Comparison of operation structures, not a sequence of inference layers. The asymmetric filters act sequentially, not one cross-shaped kernel. Sampling grids are schematic; channel operations are simplified.</p>
    <div className={styles.blockDetail}><span>EGENet</span><ArrowRight size={14} aria-hidden="true" /><span>EBlock (nonresidual)</span><ArrowRight size={14} aria-hidden="true" /><strong>ADDSC</strong></div>
    <details className={styles.details} data-eblock-detail><summary>Inspect the EBlock operation chain</summary>
      <ol className={styles.eblockChain} aria-label="EBlock operations from Figure 2">{["1 × 1 Conv", "1 × 3 ADDC", "3 × 1 ADDC", "1 × 5 ADDC", "5 × 1 ADDC", "1 × 7 ADDC", "7 × 1 ADDC", "1 × 1 Conv", "1 × 1 Conv + LeakyReLU"].map((operation, i) => <li key={i}>{operation}</li>)}</ol>
      <p>Proposed block column from Figure 2(c), with source ADDC labels retained. The research describes ADDSC within EBlocks; this inset preserves the source operation ordering, without adding a residual connection or inferring dilation factors.</p>
    </details>
    <figcaption>Website-native scientific reconstruction from manuscript Figure 1; EBlock detail follows Figure 2(c). Dilation changes sampling spacing. These explanations are not original research artwork or measured accuracy or speed gains.</figcaption>
  </figure>;
}

const throughput = [
  { hardware: "RTX 2080", fps: 766, context: "Workstation" },
  { hardware: "Jetson AGX Xavier", fps: 253, context: "Embedded GPU" },
  { hardware: "Jetson Nano", fps: 90, context: "Embedded GPU" },
];
export function ThroughputVisual() {
  return <figure className={styles.throughput} data-throughput-visual aria-labelledby="throughput-heading">
    <p className={styles.kicker}>WEB FIG. 03 / MODEL INFERENCE</p>
    <h3 id="throughput-heading">Model inference throughput</h3>
    <p className={styles.note}>Paper-reported · EGENet Medium · 224 × 224</p>
    <dl className={styles.bars}>{throughput.map((item) => <div key={item.hardware}><dt>{item.hardware}<span>{item.context}</span></dt><dd><span className={styles.barTrack} aria-hidden="true"><i style={{ width: `${item.fps / 766 * 100}%` }} /></span><strong>{item.fps} FPS</strong></dd></div>)}</dl>
    <figcaption>Supplied manuscript, Table 8. Shared FPS scale; not a power or energy-efficiency comparison. Historical timing settings remain unresolved and these benchmarks were not independently reproduced. <a href="#result-disclosure">Measurement context ↓</a></figcaption>
  </figure>;
}

export function PipelineVisual() {
  const icons = [Database, Monitor, Layers, Package, CircuitBoard, Scan];
  return <figure className={styles.pipeline} data-pipeline-visual>
    <p className={styles.kicker}>RESEARCH WORKFLOW / TRAIN → TRANSFER → INFER</p>
    <ol className={styles.pipelineSteps} aria-label="Training and embedded inference workflow">{egenet.workflow!.nodes.map((node, index) => {
      const Icon = icons[index];
      return <li key={node.name}><span className={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</span><Icon size={30} aria-hidden="true" /><strong>{node.name}</strong><span>{node.detail}</span>{index === 4 && <small>Xavier / Nano</small>}</li>;
    })}</ol>
    <figcaption>{egenet.workflow!.caption}</figcaption>
  </figure>;
}

export function EvidenceVisual() {
  return <ul className={styles.evidence} aria-label="Public research evidence">{egenet.artifacts.map((artifact) => <li key={artifact.url}>
    <a href={artifact.url} target="_blank" rel="noopener noreferrer">
      <span className={styles.evidenceType}>{artifact.type === "PAPER" ? <FileText size={20} aria-hidden="true" /> : artifact.type === "REPOSITORY" ? <TechnologyMark name="github" /> : <Database size={20} aria-hidden="true" />}{artifact.type === "PAPER" ? "PUBLICATION" : artifact.type === "REPOSITORY" ? "CODE" : artifact.type}</span>
      <strong>{artifact.type === "PAPER" ? "SN Computer Science" : artifact.type === "REPOSITORY" ? "GitHub" : "LISAC"}</strong>
      <span>{artifact.type === "PAPER" ? "Springer Nature · Original Research" : artifact.type === "REPOSITORY" ? "Public implementation" : "Research dataset artifact"}</span>
      <span className={styles.evidenceAction}>{artifact.label}<ExternalLink size={14} aria-hidden="true" /><span className={styles.srOnly}> (opens in a new tab)</span></span>
    </a>
  </li>)}</ul>;
}
