import type { Metadata } from "next";
import Link from "next/link";
import { publications } from "../../content/publications";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Verified scientific publications, preprints, embedded computer vision, hybrid quantum-classical ML, and reproducibility artifacts.",
  alternates: { canonical: "/research/" },
};

export default function ResearchPage() {
  const peerReviewedCount = publications.filter((p) => p.type !== "Preprint").length;
  const preprintCount = publications.filter((p) => p.type === "Preprint").length;
  const scholarlyJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Verified Publications & Preprints — Miguel Angel Lopez-Montiel",
    itemListElement: publications.slice(0, 6).map((pub, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "ScholarlyArticle",
        headline: pub.title,
        datePublished: String(pub.year),
        isPartOf: { "@type": "Periodical", name: pub.venue },
        url: pub.url,
        ...(pub.doi ? { sameAs: `https://doi.org/${pub.doi}` } : {}),
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(scholarlyJsonLd) }}
      />
      <p className="hero-eyebrow">Scientific Research &amp; Reproducible Artifacts</p>
      <h1>Research</h1>
      <p className="page-intro">
        Research spanning efficient real-time computer vision on low-power embedded GPUs, hybrid quantum-classical
        neural networks, medical imaging, and evidence-grounded agentic engineering. All bibliographic entries below
        are verified against ORCID (<a href="https://orcid.org/0000-0001-5367-9801">0000-0001-5367-9801</a>) and
        OpenAlex.
      </p>

      <section className="section-block" aria-labelledby="case-studies-heading" style={{ marginTop: 0, paddingTop: 0, borderTop: 0 }}>
        <h2 id="case-studies-heading">Interactive Research Case Studies</h2>
        <div className="card-grid">
          <article className="card">
            <span className="badge">Peer-reviewed journal · 2025</span>
            <h3><Link href="/research/egenet/">EGENet — Real-Time Traffic Sign Classification</Link></h3>
            <p>
              Published in SN Computer Science (Springer Nature). Evaluates efficient CNN inference on embedded
              Jetson GPUs with transparent distinction between abstract-verified and manuscript-reported results.
            </p>
            <div className="card-links">
              <Link href="/research/egenet/">Read Case Study →</Link>
              <a href="https://doi.org/10.1007/s42979-025-04634-6">DOI</a>
              <a href="https://github.com/mmontielpz/egenet">Code</a>
            </div>
          </article>
          <article className="card">
            <span className="badge">Preprint · arXiv 2023</span>
            <h3><Link href="/research/jetseg/">JetSeg — Real-Time Semantic Segmentation</Link></h3>
            <p>
              arXiv preprint (2305.11419) exploring low-power GPU-embedded semantic segmentation in PyTorch.
              Preserved explicitly as a preprint rather than a peer-reviewed journal publication.
            </p>
            <div className="card-links">
              <Link href="/research/jetseg/">Read Case Study →</Link>
              <a href="https://arxiv.org/abs/2305.11419">arXiv</a>
              <a href="https://github.com/mmontielpz/jetseg">Code</a>
            </div>
          </article>
        </div>
      </section>

      <section className="section-block" aria-labelledby="directions-heading">
        <h2 id="directions-heading">Ongoing Research Directions</h2>
        <div className="notice-box">
          <strong>Status boundary:</strong> Ongoing research in <em>Quantum Reservoir Computing</em> and{" "}
          <em>Agentic Research Development Environments</em> (TAKO) represents active investigation and experimental
          prototyping — not finalized peer-reviewed claims.
        </div>
      </section>

      <section className="section-block" aria-labelledby="publications-heading">
        <h2 id="publications-heading">
          Verified Publications ({peerReviewedCount} Peer-Reviewed · {preprintCount} Preprints)
        </h2>
        <ul className="pub-list">
          {publications.map((pub) => (
            <li key={pub.url} className="pub-item">
              <div className="pub-meta">
                <span className="badge">{pub.type}</span>
                <span>{pub.year}</span>
                <span>{pub.venue}</span>
                {pub.doi && <code>DOI: {pub.doi}</code>}
              </div>
              <div className="pub-title">
                <a href={pub.url}>{pub.title}</a>
              </div>
              <div className="pub-authors">{pub.authors}</div>
              {(pub.caseStudyHref || pub.repoUrl) && (
                <div className="card-links">
                  {pub.caseStudyHref && <Link href={pub.caseStudyHref}>Case Study</Link>}
                  {pub.repoUrl && <a href={pub.repoUrl}>Repository</a>}
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
