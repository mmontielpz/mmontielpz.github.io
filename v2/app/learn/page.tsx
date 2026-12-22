import { pageMetadata } from "../metadata";
import Link from "next/link";
import { markdownArticles } from "../../content/writing";

export const metadata = pageMetadata({
  title: "Learn",
  description:
    "Teaching background, AICA005 Resource-Aware AI Coding Agents workshop, MLE Fundamentals Lab study path, and speaking topics.",
  path: "/learn/",
});

const speakingTopics = [
  {
    title: "Efficient Computer Vision on Embedded GPUs",
    detail: "Designing compact architectures and measuring accuracy-versus-latency trade-offs on edge hardware, grounded in EGENet and LISAC.",
    href: "/research/egenet/",
    evidence: "EGENet case study",
  },
  {
    title: "Resource-Aware AI Coding Agents & Verification",
    detail: "Bounding coding-agent scope, measuring token budgets on fixed baselines, and applying deterministic checks, grounded in AICA005 and KUWAKEN.",
    href: "/writing/ai-coding-agents-token-optimization/",
    evidence: "AICA005 workshop",
  },
  {
    title: "First-Principles Machine Learning Engineering",
    detail: "Diagnosing optimization, regularization, and evaluation failure modes through reproducible Python/NumPy experiments.",
    href: "/work/mle-fundamentals-lab/",
    evidence: "MLE Fundamentals Lab",
  },
] as const;

export default function LearnPage() {
  return (
    <>
      <p className="hero-eyebrow">Teaching · Workshops · Learning Resources</p>
      <h1>Learn</h1>
      <p className="page-intro">
        University teaching, hands-on engineering workshops, and structured study paths grounded in first-principles
        machine learning and reproducible evaluation.
      </p>

      <section aria-labelledby="aica005-heading">
        <h2 id="aica005-heading">AICA005 Engineering Workshop</h2>
        <article className="card card-accent">
          <span className="badge">Workshop Overview</span>
          <h3>
            <Link href="/writing/ai-coding-agents-token-optimization/">
              AI Coding Agents: Resource-Aware Engineering →
            </Link>
          </h3>
          <p>
            Built on a real Django Media ordering bug (<code>django__django-11019</code>), the exercise compares an
            unstructured prompt (Experiment A) against a bounded resource-aware policy (Experiment B), and evaluates
            correctness, time, and measured tokens on the same baseline and test suite.
          </p>
          <div className="card-links">
            <Link href="/writing/ai-coding-agents-token-optimization/">Read the Workshop Overview</Link>
          </div>
        </article>
      </section>

      <section className="section-block" aria-labelledby="mle-heading">
        <h2 id="mle-heading">MLE from Scratch: Study Path &amp; Lab</h2>
        <article className="card">
          <p>
            Self-contained Python/NumPy notebooks and first-principles articles hosted in the{" "}
            <a href="https://github.com/mmontielpz/mle-fundamentals-lab">MLE Fundamentals Lab</a> repository and indexed
            in full on <Link href="/writing/">Writing</Link>.
          </p>
          <ol style={{ margin: ".5rem 0 0", paddingLeft: "1.25rem", color: "var(--muted)" }}>
            {markdownArticles.map((post) => (
              <li key={post.slug} style={{ marginBottom: ".35rem" }}>
                <Link href={post.href}>{post.title}</Link> ({post.date})
              </li>
            ))}
          </ol>
          <div className="card-links">
            <Link href="/writing/">Browse all writing →</Link>
            <a href="https://github.com/mmontielpz/mle-fundamentals-lab">GitHub repository</a>
          </div>
        </article>
      </section>

      <section className="section-block" aria-labelledby="speaking-topics-heading">
        <h2 id="speaking-topics-heading">Speaking &amp; Workshop Topics</h2>
        <p className="page-intro" style={{ marginBottom: "1.25rem" }}>
          Ready-to-deliver technical talks and lightning demos grounded in published research and open-source work.
          Past verified talks, workshops, and conference proceedings are listed on{" "}
          <Link href="/experience/#talks-heading">Experience</Link>.
        </p>
        <div className="card-grid">
          {speakingTopics.map((topic) => (
            <article key={topic.title} className="card">
              <h3>{topic.title}</h3>
              <p>{topic.detail}</p>
              <div className="card-links">
                <Link href={topic.href}>{topic.evidence} →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" aria-labelledby="teaching-bg-heading">
        <h2 id="teaching-bg-heading">Academic Teaching &amp; Mentoring</h2>
        <div className="notice-box">
          Served as <strong>Assistant Professor</strong> at Universidad Autónoma de Baja California (UABC, 2023–2024;
          verified via ORCID) and independently mentor aspiring engineers and researchers exploring data, software, AI,
          science, and technology (see <Link href="/about/">About</Link>). No unverified student or mentee counts are
          claimed here. See <Link href="/experience/#talks-heading">Talks &amp; Workshops</Link>.
        </div>
      </section>
    </>
  );
}
