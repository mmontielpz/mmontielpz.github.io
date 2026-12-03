import type { Metadata } from "next";
import Link from "next/link";
import { education } from "../../content/experience";

export const metadata: Metadata = {
  title: "About",
  description:
    "Professional biography, engineering philosophy, academic background, and long-term direction of Miguel López, Ph.D.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <article className="prose">
      <p className="hero-eyebrow">Biography · Engineering Philosophy · Direction</p>
      <h1>About</h1>
      <p className="page-intro">
        I’m Miguel Angel Lopez-Montiel (Miguel López, Ph.D.), an AI engineer, researcher, technical leader, and
        educator working at the intersection of machine learning, efficient computer vision, agentic systems, and
        reproducible software engineering.
      </p>

      <h2>How I Work</h2>
      <div className="card-grid" style={{ marginBottom: "2rem" }}>
        <div className="card">
          <h3>Systems-first thinking</h3>
          <p>
            Machine learning is a systems discipline where data quality, evaluation criteria, infrastructure, and
            operational constraints are inseparable from the model.
          </p>
        </div>
        <div className="card">
          <h3>Evidence over hype</h3>
          <p>
            I prioritize robustness, failure-mode analysis, and reproducible verification over leaderboard claims or
            unverified demos.
          </p>
        </div>
        <div className="card">
          <h3>Pragmatic trade-offs</h3>
          <p>
            Explicitly balancing accuracy, latency, hardware budgets, security boundaries, and long-term
            maintainability.
          </p>
        </div>
        <div className="card">
          <h3>Knowledge sharing</h3>
          <p>
            Documenting methods, building open educational labs, and mentoring engineers through first-principles
            reasoning.
          </p>
        </div>
      </div>

      <h2>Academic Foundation</h2>
      <ul>
        {education.map((e) => (
          <li key={e.degree}>
            <strong>{e.degree}</strong> — {e.institution} ({e.period})
          </li>
        ))}
      </ul>

      <h2>Long-Term Direction</h2>
      <p>
        My current open-source work explores reliable agentic engineering (<Link href="/work/kuwaken/">KUWAKEN</Link>,{" "}
        <Link href="/work/karasu/">KARASU</Link>), evidence-grounded scientific research workspaces (
        <Link href="/work/tako/">TAKO</Link>), and least-privilege developer tooling (
        <Link href="/work/jack/">JACK</Link>), alongside ongoing research in efficient vision and hybrid
        quantum-classical machine learning (<Link href="/research/">Research</Link>).
      </p>
    </article>
  );
}
