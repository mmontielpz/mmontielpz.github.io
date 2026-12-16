import Link from "next/link";
import ArtifactLink from "../../components/ArtifactLink";
import ResearchFeature from "../../components/research/Features";
import { historicalResearch, orcidRecord } from "../../content/experience";
import { egenetPublication, jetsegPublication, priorityPublications, publicationDateLabel, publications, publicationVerificationDate } from "../../content/publications";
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

export default function ResearchPage() {
  const scholarlyJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Selected publications and preprints — Miguel Lopez-Montiel",
    itemListElement: priorityPublications.map((publication, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "ScholarlyArticle",
        headline: publication.title,
        author: publication.authors.split(", ").map((name) => ({ "@type": "Person", name })),
        datePublished: publication.published,
        isPartOf: { "@type": publication.type === "Peer-reviewed journal" ? "Periodical" : "CreativeWork", name: publication.venue },
        url: publication.url,
        sameAs: `https://doi.org/${publication.doi}`,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(scholarlyJsonLd).replace(/</g, "\\u003c") }} />
      <p className="hero-eyebrow">Publications, preprints &amp; research artifacts</p>
      <h1>Research</h1>
      <p className="page-intro">
        Computer vision under hardware constraints: traffic-sign detection and classification,
        efficient semantic segmentation, and collaborative research on industrial welding inspection.
      </p>

      <section className="section-block" aria-labelledby="case-studies-heading" style={{ marginTop: 0, paddingTop: 0, borderTop: 0 }}>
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
        <p className="page-intro">Bibliographic records checked on <time dateTime={publicationVerificationDate}>December 14, 2026</time>. <a href={orcidRecord.href}>ORCID profile</a></p>
        <ul className="pub-list">
          {publications.map((publication) => (
            <li key={publication.doi} className="pub-item">
              <div className="pub-meta">
                <span className="badge">{publication.type}</span>
                <time dateTime={publication.published}>{publicationDateLabel(publication)}</time>
                <span>{publication.venue}</span>
                <code>DOI: {publication.doi}</code>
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
