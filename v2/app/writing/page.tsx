import type { Metadata } from "next";
import Link from "next/link";
import { migratedArticles } from "../../content/writing";

export const metadata: Metadata = {
  title: "Writing",
  description: "Technical articles on machine learning fundamentals, AI systems, and resource-aware agentic engineering.",
  alternates: { canonical: "/writing/" },
};

export default function WritingPage() {
  return (
    <>
      <p className="hero-eyebrow">Articles &amp; Interactive Technical Guides</p>
      <h1>Writing</h1>
      <p className="page-intro">
        Technical notes, first-principles machine learning articles (preserving original publication dates and URLs),
        and interactive engineering learning experiences.
      </p>

      <section aria-labelledby="learning-lab-heading" style={{ marginBottom: "2rem" }}>
        <article className="card card-accent">
          <p className="hero-eyebrow" style={{ marginBottom: ".25rem" }}>
            Learning portal · workshop preparation
          </p>
          <h2 id="learning-lab-heading" style={{ fontSize: "1.3rem", margin: 0 }}>
            <Link href="/writing/ai-coding-agents-token-optimization/">
              AI coding agents: token optimization →
            </Link>
          </h2>
          <p>
            Explore a real Django Media ordering issue, choose an agent resource policy, and prepare a verified
            engineering workflow.
          </p>
        </article>
      </section>

      <section aria-labelledby="articles-list-heading">
        <h2 id="articles-list-heading">Published Articles</h2>
        <ul className="pub-list">
          {migratedArticles
            .filter((a) => a.kind === "Article")
            .map((post) => (
              <li key={post.slug} className="pub-item">
                <div className="pub-meta">
                  <span className="badge">{post.date}</span>
                  <span>{post.tags.join(" · ")}</span>
                </div>
                <div className="pub-title">
                  <Link href={post.href}>{post.title}</Link>
                </div>
                <p style={{ margin: ".25rem 0 0", color: "var(--muted)", fontSize: ".92rem" }}>
                  {post.summary}
                </p>
              </li>
            ))}
        </ul>
      </section>
    </>
  );
}
