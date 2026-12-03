import type { Metadata } from "next";
import Link from "next/link";
import { markdownArticles } from "../../content/writing";

export const metadata: Metadata = {
  title: "Learn",
  description:
    "Educational hub: MLE from Scratch series, AICA005 Resource-Aware AI Coding Agents workshop portal, and university teaching background.",
  alternates: { canonical: "/learn/" },
};

export default function LearnPage() {
  return (
    <>
      <p className="hero-eyebrow">Teaching · Workshops · Open Learning Resources</p>
      <h1>Learn</h1>
      <p className="page-intro">
        Open educational resources focused on first-principles machine learning engineering and disciplined,
        resource-aware workflows with AI coding agents.
      </p>

      <section aria-labelledby="aica005-heading">
        <h2 id="aica005-heading">Interactive Engineering Workshop — AICA005</h2>
        <article className="card card-accent">
          <span className="badge">Interactive Learning Portal · Public Lab</span>
          <h3>
            <Link href="/writing/ai-coding-agents-token-optimization/">
              AI Coding Agents: Resource-Aware Engineering →
            </Link>
          </h3>
          <p>
            Work through a real Django Media ordering bug (<code>django__django-11019</code>), compare an
            unstructured prompt (Experiment A) against a bounded resource-aware policy (Experiment B), and evaluate
            correctness, time, and measured tokens on the same baseline and test suite.
          </p>
          <div className="card-links">
            <Link href="/writing/ai-coding-agents-token-optimization/">Open Interactive Portal</Link>
            <a href="https://github.com/mmontielpz/aica005-django-agent-workshop">Workshop Repository ↗</a>
          </div>
        </article>
      </section>

      <section className="section-block" aria-labelledby="mle-heading">
        <h2 id="mle-heading">MLE from Scratch — Foundations Series</h2>
        <p className="page-intro" style={{ marginBottom: "1.25rem" }}>
          First-principles articles paired with the open-source{" "}
          <a href="https://github.com/mmontielpz/mle-fundamentals-lab">MLE Fundamentals Lab</a> repository.
        </p>
        <div className="card-grid">
          {markdownArticles.map((post) => (
            <article key={post.slug} className="card">
              <span className="badge">{post.date}</span>
              <h3><Link href={post.href}>{post.title}</Link></h3>
              <p>{post.summary}</p>
              <div className="card-links">
                <Link href={post.href}>Read Article →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" aria-labelledby="teaching-bg-heading">
        <h2 id="teaching-bg-heading">Academic Teaching &amp; Mentoring</h2>
        <div className="notice-box">
          Served as <strong>Associate Professor</strong> at Universidad Autónoma de Baja California (UABC, 2023–2024;
          verified via ORCID) and mentor for engineering and applied research collaborations. No unverified student
          counts or institutional completion metrics are claimed here. See{" "}
          <Link href="/experience/#talks">Conference Proceedings &amp; Workshops</Link>.
        </div>
      </section>
    </>
  );
}
