import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import ArtifactLink from "../../../components/ArtifactLink";
import { DoctoralCover } from "../../../components/research/Covers";
import styles from "../../../components/research/Research.module.css";
import { Contributions, Detections, Gallery, RecordCards, Section, Technologies, Timeline } from "../../../components/research/Sections";
import Diagram from "../../../components/physical-ai/Diagram";
import base from "../../../components/physical-ai/PhysicalAi.module.css";
import { publicationByDoi, publicationDateLabel } from "../../../content/publications";
import { site } from "../../../content/site";
import {
  blockOperations, classifierAccuracy, nanoResults, xavierResults, detectorResults, evaluationDiagram, researchArchitectures, researchContributions, researchDatasets, researchEvents, researchPublicationDois,
  researchScopes, researchTechnologies, researchTimeline, trafficSignResearch,
} from "../../../content/traffic-sign-research";
import { pageMetadata } from "../../metadata";

export const metadata = pageMetadata({
  title: trafficSignResearch.name,
  description: trafficSignResearch.tagline,
  path: trafficSignResearch.path,
});

// Checked 2026-12-15: IEEE Access is CC BY 4.0; arXiv is open. The other two are closed.
const openAccess: Partial<Record<string, string>> = {
  "10.1109/ACCESS.2021.3097969": "https://ieeexplore.ieee.org/ielx7/6287639/9312710/09490209.pdf",
  "10.48550/arXiv.2305.11419": "https://arxiv.org/pdf/2305.11419",
};

const datasets: Partial<Record<string, string>> = {
  "10.1109/ACCESS.2021.3097969": trafficSignResearch.tinyLisa,
  "10.1007/s42979-025-04634-6": trafficSignResearch.lisac,
};

const kaggle = site.profiles.find((profile) => profile.label === "Kaggle")?.href;

export default function TrafficSignResearchPage() {
  return (
    <article className={base.study}>
      <Link className={base.back} href="/research/">← Back to Research</Link>
      <header className={base.hero}>
        <div>
          <p className="hero-eyebrow">Efficient Computer Vision / Doctoral Research</p>
          <h1 className={styles.longTitle}>{trafficSignResearch.name}</h1>
          <p className={base.subtitle}>{trafficSignResearch.subtitle}</p>
          <p className={base.projectMeta}>{trafficSignResearch.meta}</p>
          <ul className={`tag-list ${base.heroTags}`} aria-label="Research technologies">
            {trafficSignResearch.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <div className={base.heroActions}>
            <a className="button button-primary" href="#benchmarking">Benchmark results <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="button button-secondary" href="#publications">Publications <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <DoctoralCover id="doctoral-hero" />
      </header>

      <Section id="problem" title="Research problem">
        <div className={base.copy}>
          <p>Accurate perception alone does not make a neural network suitable for a resource-constrained device. The research evaluated and designed vision models against compute, memory, latency, and predictive performance together.</p>
          <p>The work followed the <Link href="/work/autonomo-mini/">autoNOMO institutional research</Link>, shifting from robotics integration to the efficiency of the perception algorithms themselves.</p>
          <p>Thesis advisors: Dr. Moisés Sánchez Adame and Dr. Ulises Orozco Rosas.</p>
        </div>
      </Section>

      <Section id="scope" title="Three different tasks">
        <ul className={`${base.engineeringCards} ${styles.scopes}`} aria-label="Research tasks">
          {researchScopes.map((scope) => (
            <li key={scope.title}>
              <h3>{scope.title}</h3>
              <p>{scope.question}</p>
              <p className={styles.date}>{scope.work}</p>
              {scope.href.startsWith("#") ? <a href={scope.href}>{scope.link}</a> : <Link href={scope.href}>{scope.link}</Link>}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="benchmarking" title="Detector benchmarking">
        <div className={base.copy}>
          <p>The IEEE Access study compared two single-shot detectors on CPU, GPU, TPU, and an embedded Jetson AGX Xavier. It used <a href={trafficSignResearch.tinyLisa}>Tiny LISA</a>, a balanced subset of 900 samples in three traffic-sign superclasses, split 90% for training and 10% for testing.</p>
          <p>A companion Springer chapter evaluated Faster R-CNN and SSD with ResNet and MobileNet feature extractors on Jetson Nano. Each study is reported under its own hardware setup.</p>
        </div>
        <Diagram id="evaluation-diagram" diagram={evaluationDiagram} />
        <div className={styles.tableWrap} role="region" aria-label="Published detector results" tabIndex={0}>
          <table>
            <caption>Selected results from the IEEE Access article, 2021, on the 10% test split of Tiny LISA.</caption>
            <thead>
              <tr><th scope="col">Measurement</th>{detectorResults.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr>
            </thead>
            <tbody>
              {detectorResults.rows.map((row) => (
                <tr key={row.label}><th scope="row">{row.label}</th>{row.values.map((value, index) => <td key={detectorResults.columns[index]}>{value}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="plots" title="Experimental plots">
        <details className={styles.plots}>
          <summary>Training loss and precision–recall</summary>
          <Gallery slot="doctoralPlots" label="Published plots" />
        </details>
      </Section>

      <Detections />

      <Section id="trajectory" title="Research milestones">
        <div className={styles.wide}><Timeline label="Doctoral research milestones" items={researchTimeline} /></div>
        <Gallery slot="doctoralExperiments" label="Predoctoral experiments" />
      </Section>

      <Section id="architecture-research" title="Efficient architectures">
        <div className={base.copy}>
          <p><strong>EGENet</strong> is a compact CNN for traffic-sign <em>classification</em> on embedded GPUs, built around efficient convolutions with attention to model complexity, memory, and inference latency. The thesis title addresses detection; this model contribution addresses classification.</p>
          <p><strong>JetSeg</strong> is a separate <em>semantic segmentation</em> study released as a preprint in May 2023, with a lightweight encoder, an adapted decoder, and a task-specific loss.</p>
          <p><Link href="/research/egenet/">EGENet project and published results</Link> · <Link href="/research/jetseg/">JetSeg project and preprint results</Link></p>
        </div>
      </Section>

      <Section id="classifier-results" title="Embedded classification benchmarks">
        <div className={base.copy}>
          <p>EGENet&apos;s proposed block chains asymmetric dilated depthwise convolutions (ADDC) with growing kernel sizes between pointwise convolutions.</p>
          <ol className="tag-list" aria-label="Operations in the proposed block">
            {blockOperations.map((operation, index) => <li key={index}>{operation}</li>)}
          </ol>
          <dl className={styles.scores}>
            {classifierAccuracy.map((score) => <div key={score.label}><dt>{score.label}</dt><dd>{score.value}</dd></div>)}
          </dl>
          <p>On Jetson AGX Xavier, EGENet had the fewest parameters and FLOPs and the lowest model memory and latency of the four models compared. MobileNetV3 small had the lower memory access cost.</p>
          <p>Accuracy and latency here are from the doctoral thesis test splits and device measurements. The <Link href="/research/egenet/">journal article</Link> reports 253 FPS on Xavier and 90 FPS on Nano.</p>
        </div>
        {[
          { label: "Jetson AGX Xavier results", caption: "Jetson AGX Xavier 32 GB, JetPack 5.0.2. Doctoral thesis, Table 4.9.", data: xavierResults },
          { label: "Jetson Nano results", caption: "Jetson Nano 4 GB, JetPack 4.6.1. Doctoral thesis, Table 4.10.", data: nanoResults },
        ].map(({ label, caption, data }) => (
          <div key={label} className={styles.tableWrap} role="region" aria-label={label} tabIndex={0}>
            <table>
              <caption>{caption} Input 3 × 224 × 224, 43 classes.</caption>
              <thead><tr><th scope="col">Model</th>{data.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
              <tbody>
                {data.rows.map((row) => (
                  <tr key={row.label}><th scope="row">{row.label}</th>{row.values.map((value, index) => <td key={data.columns[index]}>{value}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
        <details className={styles.plots}>
          <summary>Confusion matrices</summary>
          <Gallery slot="doctoralMatrices" label="Confusion matrices" />
        </details>
      </Section>

      <Section id="contributions" title="Technical contributions">
        <Contributions items={researchContributions} />
      </Section>

      <Section id="publications" title="Publications">
        <ul className={`pub-list ${styles.wide}`}>
          {researchPublicationDois.map((doi) => {
            const publication = publicationByDoi(doi);
            return (
              <li key={doi} className="pub-item">
                <div className="pub-meta">
                  <span className="badge">{publication.type}</span>
                  <time dateTime={publication.published}>{publicationDateLabel(publication)}</time>
                  <span>{publication.venue}</span>
                  <code>DOI: {publication.doi}</code>
                </div>
                <h3 className="pub-title"><a href={publication.url}>{publication.title}</a></h3>
                <div className="pub-authors">{publication.authors}</div>
                <div className="card-links">
                  <a href={publication.url}>DOI<span className={styles.srOnly}>: {publication.title}</span></a>
                  {openAccess[doi] && <a href={openAccess[doi]}>Open access<span className={styles.srOnly}>: {publication.title}</span></a>}
                  {datasets[doi] && <a href={datasets[doi]}>Dataset<span className={styles.srOnly}>: {publication.title}</span></a>}
                  {publication.repoUrl && <ArtifactLink href={publication.repoUrl} type="repository">Repository</ArtifactLink>}
                  {publication.caseStudyHref && <Link href={publication.caseStudyHref}>Case study<span className={styles.srOnly}>: {publication.title}</span></Link>}
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="datasets" title="Research Datasets">
        <div className={styles.wide}>
          <ul className={styles.datasets} aria-label="Published datasets">
            {researchDatasets.map((dataset) => (
              <li key={dataset.name}>
                <h3><a href={dataset.href}>{dataset.name} on Kaggle</a></h3>
                <p>{dataset.detail}</p>
                <p className={styles.date}>{dataset.task} · Kaggle license: {dataset.license}</p>
              </li>
            ))}
          </ul>
          <p className={styles.detectionNote}>
            Both derive from the LISA database, whose own terms also apply. <a href={kaggle}>Kaggle profile</a>
          </p>
        </div>
      </Section>

      <Section id="talks" title="Talks and examinations">
        <div className={styles.wide}><RecordCards label="Dated records" records={researchEvents} /></div>
        <Gallery slot="doctoralOutreach" label="Research photographs" />
      </Section>

      <Section id="technologies" title="Technologies">
        <Technologies items={researchTechnologies} secondary={{ label: "Model architectures", names: researchArchitectures }} />
      </Section>

      <Section id="limits" title="Research scope">
        <div className={base.copy}>
          <p>Results are research evaluations on the stated hardware and datasets, ahead of any on-road or closed-loop driving study.</p>
          <p>Detection, classification, and segmentation are each reported with their own metrics.</p>
        </div>
      </Section>
    </article>
  );
}
