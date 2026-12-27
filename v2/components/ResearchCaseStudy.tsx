import type { ReactNode } from "react";
import Link from "next/link";
import { FileText, CodeXml, ExternalLink, Database, Scan, Cpu, Monitor, CircuitBoard, FlaskConical, Layers, ArrowRight, ArrowDown, Box } from "lucide-react";
import TechnologyMark from "./TechnologyMark";
import ResearchFigure from "./ResearchFigure";
import SegmentationConcept from "./SegmentationConcept";
import type { Artifact, ResearchCaseStudy as CaseStudy } from "../content/research-case-study";
import styles from "./ResearchCaseStudy.module.css";

function ArtifactLinks({ artifacts }: { artifacts: Artifact[] }) {
  return <ul className={styles.actions} aria-label="Public research artifacts">
    {artifacts.map((artifact) => <li key={artifact.url}>
      <a className="button button-secondary" href={artifact.url} target="_blank" rel="noopener noreferrer">
        {artifact.type === "PAPER" ? <FileText size={18} aria-hidden="true" /> : artifact.type === "REPOSITORY" ? <TechnologyMark name="github" /> : artifact.type === "DATASET" ? <Database size={18} aria-hidden="true" /> : <CodeXml size={18} aria-hidden="true" />}
        {artifact.label} <ExternalLink size={14} aria-hidden="true" />
        <span className={styles.srOnly}> (opens in a new tab)</span>
      </a>
    </li>)}
  </ul>;
}


function ConceptualFlow({ nodes, caption, label }: { nodes: { name: string; detail: string }[]; caption: string; label: string }) {
  return <figure className={styles.diagram}>
    <ol className={`${styles.flow} ${styles.workflow}`} aria-label={label}>
      {nodes.map((node, index) => <li key={node.name}><span className={styles.nodeIndex} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><strong>{node.name}</strong><span>{node.detail}</span></li>)}
    </ol>
    <figcaption>{caption}</figcaption>
  </figure>;
}

type ResearchVisuals = {
  publication?: ReactNode;
  domain?: ReactNode;
  architecture?: ReactNode;
  approachDetail?: ReactNode;
  throughput?: ReactNode;
  pipeline?: ReactNode;
  evidence?: ReactNode;
  implementation?: ReactNode;
  experimentalSetupHeading?: ReactNode;
  researchRecord?: ReactNode;
  measurementNoteLabel?: string;
};

export default function ResearchCaseStudy({ study, visuals = {} }: { study: CaseStudy; visuals?: ResearchVisuals }) {
  return <article className={styles.study}>
    <header className={`${styles.hero}${visuals.domain ? ` ${styles.visualHero}` : ""}`}>
      <Link className={styles.back} href="/research/">← Research</Link>
      {visuals.publication ?? <p className={styles.eyebrow}>{study.year}</p>}
      <h1>{study.title}<span>{study.subtitle}</span></h1>
      <p className={styles.summary}>{study.summary}</p>
      <ul className={styles.tags} aria-label="Research areas">{study.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      <ArtifactLinks artifacts={study.artifacts} />
      {visuals.domain && <div className={styles.domainVisual}>{visuals.domain}</div>}
    </header>

    <section className={styles.section} aria-labelledby="problem-heading">
      <p className={styles.number} aria-hidden="true">01 / QUESTION</p>
      <div><h2 id="problem-heading">{study.problemHeading ?? "Perception within a compute budget"}</h2><p>{study.problem}</p>{study.segmentationConcept !== false && <SegmentationConcept />}</div>
    </section>

    <section className={styles.section} aria-labelledby="method-heading">
      <p className={styles.number} aria-hidden="true">02 / APPROACH</p>
      <div><h2 id="method-heading">Designing the model around the constraint</h2><p>{study.contribution}</p>
        {visuals.architecture ?? <figure className={styles.diagram}>
          <ol aria-label="Model inference flow" className={styles.flow}>
            {study.architecture.map((node) => <li key={node.name}><span className={styles.nodeIndex} aria-hidden="true">{String(study.architecture.indexOf(node) + 1).padStart(2, "0")}</span><strong>{node.name}</strong><span>{node.detail}</span>{node.parts && <div className={styles.parts}><span>Uses</span>{node.parts.map((part) => <b key={part}>{part}</b>)}</div>}</li>)}
          </ol>
          <div className={styles.training}><FlaskConical size={20} aria-hidden="true" /><div><strong>{study.trainingObjective?.name ?? "JetLoss"}</strong><span>{study.trainingObjective?.detail ?? "Training objective · outside the inference path"}</span></div></div>
          <figcaption>{study.diagramCaption}</figcaption>
        </figure>}
        {study.researchFigures?.[0] && <ResearchFigure figure={study.researchFigures[0]} />}
        {study.researchFigures && study.researchFigures.length > 1 && <details className={styles.componentDetail}>
          <summary>Inside JetSeg: explore the convolution design</summary>
          <p className={styles.note}>Optional component detail from the original research source.</p>
          {study.researchFigures.slice(1).map((figure) => <ResearchFigure key={figure.id} figure={figure} />)}
        </details>}
        {visuals.approachDetail ?? (study.approachDetail && <details className={styles.componentDetail}>
          <summary>{study.approachDetail.title}</summary>
          <ConceptualFlow nodes={study.approachDetail.nodes} caption={study.approachDetail.caption} label="ADDSC conceptual operations" />
        </details>)}
        <dl className={styles.components}>{study.components.map((item) => <div key={item.name}><dt>{item.name}</dt><dd>{item.detail}</dd></div>)}</dl>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="role-heading">
      <p className={styles.number} aria-hidden="true">03 / CONTRIBUTION</p>
      <div><h2 id="role-heading">Technical contribution</h2><p>{study.role}</p><p className={styles.note}>{study.roleBoundary}</p></div>
    </section>

    <section className={styles.section} aria-labelledby="evaluation-heading">
      <p className={styles.number} aria-hidden="true">04 / EVALUATION</p>
      <div><h2 id="evaluation-heading">From workstation to embedded hardware</h2>
        {visuals.experimentalSetupHeading}
        <dl className={styles.context}>{study.context.filter((item) => item.label !== "Hardware").map((item) => <div key={item.label}><dt>{item.label === "Dataset" ? <Database size={16} aria-hidden="true" /> : item.label === "Reported input" ? <Scan size={16} aria-hidden="true" /> : item.label === "Implementation" ? <CodeXml size={16} aria-hidden="true" /> : <Cpu size={16} aria-hidden="true" />}{item.label}</dt><dd>{item.label === "Implementation" && visuals.implementation ? visuals.implementation : item.label === "Implementation" && item.value === "Python / PyTorch" ? <span className={styles.implementation}><span><TechnologyMark name="python" />Python</span><span><TechnologyMark name="pytorch" />PyTorch</span></span> : item.value}</dd></div>)}</dl>
        <ol className={styles.hardware} aria-label="Evaluation hardware progression">{study.hardware.map((device, index) => <li key={device.name}>{index === 0 ? <Monitor size={28} aria-hidden="true" /> : <CircuitBoard size={28} aria-hidden="true" />}<span>{device.context}</span><strong>{device.name}</strong>{index < study.hardware.length - 1 && <ArrowRight className={styles.progressArrow} size={18} aria-hidden="true" />}</li>)}</ol><p className={styles.note}>Hardware contexts, not a measured power or energy comparison.</p><p>{study.methodology}</p>
        <div className={styles.results}><h3>{study.resultHeading ?? "Reported in the preprint"}</h3>{study.resultContext && <p className={styles.note}>{study.resultContext}</p>}
          <dl>
            {study.results.map((result) => (
              <div key={result.label}>
                <dt>{result.label}</dt>
                <dd>
                  {result.value}{" "}
                  <span className={styles.metricQualifier}>{study.resultQualifier ?? "Reported in preprint"}</span>
                </dd>
              </div>
            ))}
          </dl>
          <a className={styles.disclosureLink} href="#result-disclosure">Read measurement limitations <ArrowDown size={14} aria-hidden="true" /></a><p id="result-disclosure" tabIndex={-1} className={styles.note}>{visuals.measurementNoteLabel && <span className={styles.measurementNoteLabel}>{visuals.measurementNoteLabel}</span>}{study.disclosure}</p>
        </div>
        {visuals.throughput}
        {study.secondaryResult && <p className={styles.note}>{study.secondaryResult}</p>}
        {study.limitations && <details className={styles.componentDetail}>
          <summary>Research limitations and unresolved context</summary>
          <ul className={styles.limitations}>{study.limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}</ul>
        </details>}
      </div>
    </section>

    <section className={styles.section} aria-labelledby="journey-heading">
      <p className={styles.number} aria-hidden="true">05 / TRANSLATION</p>
      <div><h2 id="journey-heading">Research → Apply → Build</h2>
        <ol className={styles.journey}>{study.stages.map((stage, index) => <li key={stage.name}><span className={styles.stageIcon}>{index === 0 ? <FlaskConical size={24} aria-hidden="true" /> : index === 1 ? <Layers size={24} aria-hidden="true" /> : <Box size={24} aria-hidden="true" />}</span><strong>{stage.name}</strong><span>{stage.detail}</span>{index < study.stages.length - 1 && <ArrowRight className={styles.progressArrow} size={18} aria-hidden="true" />}</li>)}</ol>
        {study.workflow && <><h3>{study.workflow.title}</h3>{visuals.pipeline ?? <ConceptualFlow nodes={study.workflow.nodes} caption={study.workflow.caption} label="Training and embedded inference workflow" />}</>}
        <h3>Why the engineering problem matters</h3><p>{study.relevance}</p>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="evidence-heading">
      <p className={styles.number} aria-hidden="true">06 / EVIDENCE</p>
      <div><h2 id="evidence-heading">Inspect the work</h2><p>{study.evidenceSummary ?? "The preprint explains the proposed method and reported experiments. The companion repository exposes the implementation. Code availability does not establish full reproducibility."}</p>{visuals.researchRecord}{visuals.evidence ?? <ArtifactLinks artifacts={study.artifacts} />}
        {study.exploration.length > 0 && <aside className={styles.exploration} aria-labelledby="exploration-heading"><h3 id="exploration-heading">Potential future exploration</h3><p>{study.exploration.join(" · ")}</p><p className={styles.note}>Exploratory directions, not original results or a committed roadmap. Any revisit would require a new reproduction effort before new quantitative claims.</p></aside>}
      </div>
    </section>
  </article>;
}
