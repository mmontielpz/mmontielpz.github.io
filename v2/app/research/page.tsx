import Link from "next/link";
import ArtifactLink from "../../components/ArtifactLink";
import JsonLd from "../../components/JsonLd";
import { personRef } from "../../content/structured-data";
import ResearchFeature from "../../components/research/Features";
import { historicalResearch, orcidRecord } from "../../content/experience";
import { egenetPublication, jetsegPublication, peerReviewedHighlights, publicationByDoi, publicationDateLabel, publications, publicationVerificationDate, scholarMetrics } from "../../content/publications";
import { site } from "../../content/site";
import { pageMetadata } from "../metadata";

export const metadata = pageMetadata({
  title: "Research",
  description: "Research on autonomous perception, embedded computer vision, traffic-sign detection and classification, and industrial vision, with publication and code links.",
  path: "/research/",
});

const caseStudies = [
  {
    publication: egenetPublication,
    title: "EGENet — Real-Time Traffic Sign Classification",
    summary: "A hardware-aware neural architecture for traffic-sign classification, with separate reporting for classification and embedded GPU inference.",
  },
  {
    publication: jetsegPublication,
    title: "JetSeg — Real-Time Semantic Segmentation",
    summary: "An arXiv preprint on efficient road-scene segmentation, with a public PyTorch implementation and documented limits on historical measurements.",
  },
];

const researchAreas = [
  {
    title: "Industrial computer vision",
    summary: "Vision transformers for aluminum TIG weld inspection, developed with ITJ Labs coauthors, reporting 98–99% accuracy across binary and multiclass tasks on datasets of 2,400 to 8,000 images. I was corresponding author, led project administration, and shared methodology, supervision, and review.",
    works: [["Journal article", "10.3390/mca30020024"], ["Conference paper", "10.1117/12.3063965"]],
  },
  {
    title: "Biomedical imaging",
    summary: "Coauthored studies applying deep learning to skin cancer, COVID-19, and spine lesion images.",
    works: [["Skin cancer", "10.1007/978-3-031-88279-1_1"], ["COVID-19", "10.1007/978-3-031-55684-5_6"], ["Spine lesions", "10.1117/12.3064112"]],
  },
  {
    title: "Quantum machine learning",
    summary: "Collaborative work on quanvolutional, hybrid, and continuous-variable quantum neural networks for image classification.",
    works: [["MedMNIST", "10.1088/1402-4896/ae7bd1"], ["Hybrid quantum layer", "10.1117/12.3027860"], ["Quanvolution", "10.1007/978-3-031-28999-6_4"]],
  },
];

const publicationList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `Publications and preprints — ${site.publishedName}`,
  itemListElement: publications.map((publication, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "ScholarlyArticle",
      headline: publication.title,
      author: publication.authors.split(", ").map((name) => (/^Miguel (Angel )?L[oó]pez/.test(name) ? { ...personRef, name } : { "@type": "Person", name })),
      datePublished: publication.published,
      isPartOf: { "@type": publication.type.includes("ournal") ? "Periodical" : "CreativeWork", name: publication.venue },
      url: publication.url,
      ...(publication.doi && {
        identifier: { "@type": "PropertyValue", propertyID: "DOI", value: publication.doi },
        sameAs: `https://doi.org/${publication.doi}`,
      }),
    },
  })),
};

export default function ResearchPage() {
  return (
    <>
      <JsonLd data={publicationList} />
      <p className="hero-eyebrow">Publications, preprints &amp; research artifacts</p>
      <h1>Research</h1>
      <p className="page-intro">
        Computer vision under hardware constraints: traffic-sign detection and classification,
        efficient semantic segmentation, and collaborative research on industrial welding inspection.
      </p>

      <nav className="jump-links" aria-label="On this page">
        <ul>
          <li><a href="#peer-reviewed-highlights-heading">Peer-reviewed highlights</a></li>
          <li><a href="#case-studies-heading">Case studies</a></li>
          <li><a href="#areas-heading">Applied research</a></li>
          <li><a href="#autonomous-systems">Autonomous systems</a></li>
          <li><a href="#publications-heading">Publications</a></li>
        </ul>
      </nav>

      <section className="section-block" aria-labelledby="peer-reviewed-highlights-heading" style={{ marginTop: 0, paddingTop: 0, borderTop: 0 }}>
        <h2 id="peer-reviewed-highlights-heading">Peer-reviewed publication highlights</h2>
        <div className="card-grid">
          {peerReviewedHighlights.map(({ publication, role, focus }) => (
            <article key={publication.doi} className="card">
              <p className="pub-meta">{publication.type} · {role} · {publication.venue}</p>
              <h3><a href={publication.url}>{publication.title}</a></h3>
              <p>{focus}</p>
              <p className="pub-meta">
                <time dateTime={publication.published}>{publicationDateLabel(publication)}</time> · <code>DOI: {publication.doi}</code>
              </p>
              <div className="card-links">
                <ArtifactLink href={publication.url} type="publication">Journal article</ArtifactLink>
                {publication.caseStudyHref && <Link href={publication.caseStudyHref}>Case Study</Link>}
                {publication.repoUrl && <ArtifactLink href={publication.repoUrl} type="repository">Code</ArtifactLink>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" aria-labelledby="case-studies-heading">
        <h2 id="case-studies-heading">Interactive Research Case Studies</h2>
        <div className="card-grid">
          {caseStudies.map(({ publication, title, summary }) => (
            <article key={publication.doi} className="card">
              <p className="pub-meta">{publication.type} · {publicationDateLabel(publication)}</p>
              <h3>{publication.caseStudyHref && <Link href={publication.caseStudyHref}>{title}</Link>}</h3>
              <p>{summary}</p>
              <div className="card-links">
                {publication.caseStudyHref && <Link href={publication.caseStudyHref}>Read Case Study →</Link>}
                <ArtifactLink href={publication.url} type="publication">{publication.type === "Preprint" ? "arXiv" : "Journal article"}</ArtifactLink>
                {publication.repoUrl && <ArtifactLink href={publication.repoUrl} type="repository">Code</ArtifactLink>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" aria-labelledby="areas-heading">
        <h2 id="areas-heading">Applied and collaborative research</h2>
        <div className="card-grid">
          {researchAreas.map(({ title, summary, works }) => (
            <article key={title} className="card">
              <h3>{title}</h3>
              <p>{summary}</p>
              <div className="card-links">
                {works.map(([label, doi]) => <a key={doi} href={publicationByDoi(doi).url}>{label}</a>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" aria-labelledby="trajectory-heading">
        <h2 id="trajectory-heading">Autonomous systems research</h2>
        <div className="card-grid">
          <ResearchFeature project="doctoral" />
          <ResearchFeature project="autonomo" />
        </div>
      </section>

      <section className="section-block prose" id="autonomous-systems" aria-labelledby="autonomous-systems-heading">
        <h2 id="autonomous-systems-heading">{historicalResearch.title}</h2>
        <p>{historicalResearch.summary}</p>
        <ul>
          {historicalResearch.evidence.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
          <li><Link href="/experience/#autonomous-perception">Robotics, talks, and academic milestones</Link></li>
        </ul>
        <h3>Embedded and industrial computer vision</h3>
        <p>
          Doctoral research evaluated traffic-sign detectors across hardware platforms and designed EGENet, a compact classifier benchmarked on embedded GPUs. In industrial vision, a coauthored study compared
          vision transformers for classifying welding defects.
        </p>
      </section>

      <section className="section-block prose" aria-labelledby="directions-heading">
        <h2 id="directions-heading">Ongoing Research Directions</h2>
        <p>Current directions: efficient neural networks, quantum reservoir computing, and tools for reproducible research such as <Link href="/work/tako/">TAKO</Link>.</p>
      </section>

      <section className="section-block" aria-labelledby="publications-heading">
        <h2 id="publications-heading">Publications and preprints</h2>
        <p className="page-intro">Bibliographic records checked on <time dateTime={publicationVerificationDate}>December 15, 2026</time>. <a href={orcidRecord.href}>ORCID profile</a>{site.academicProfiles.map((p) => <span key={p.href}> · <a href={p.href}>{p.label}</a></span>)}</p>
        <p>
          <a href={site.profiles.find((p) => p.label === "Google Scholar")?.href}>Google Scholar</a>, {scholarMetrics.retrieved}:{" "}
          {scholarMetrics.citations} citations, h-index {scholarMetrics.hIndex}, i10-index {scholarMetrics.i10Index}.
        </p>
        <ul className="pub-list">
          {publications.map((publication) => (
            <li key={publication.url} className="pub-item">
              <div className="pub-meta">
                <span className="badge">{publication.type}</span>
                <time dateTime={publication.published}>{publicationDateLabel(publication)}</time>
                <span>{publication.venue}</span>
                <code>{publication.doi ? `DOI: ${publication.doi}` : publication.reference}</code>
              </div>
              <div className="pub-title"><a href={publication.url}>{publication.title}</a></div>
              <div className="pub-authors">{publication.authors}</div>
              {(publication.caseStudyHref || publication.repoUrl) && (
                <div className="card-links">
                  {publication.caseStudyHref && <Link href={publication.caseStudyHref}>Case Study</Link>}
                  {publication.repoUrl && <ArtifactLink href={publication.repoUrl} type="repository">Repository</ArtifactLink>}
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
