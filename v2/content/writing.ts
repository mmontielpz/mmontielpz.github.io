import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

export interface ArticleSummary {
  slug: string;
  title: string;
  /** Shorter browser and search title; the page keeps the full heading. */
  seoTitle?: string;
  date: string;
  tags: string[];
  summary: string;
  href: string;
  kind: "Article" | "Engineering Workshop";
  sourceFile?: string;
}

export const migratedArticles: readonly ArticleSummary[] = [
  {
    slug: "ai-coding-agents-token-optimization",
    title: "AI coding agents: token optimization",
    date: "2026-10-08",
    tags: ["agentic-engineering", "workshop", "django", "token-optimization"],
    summary:
      "Explore a real Django Media ordering issue, and compare unstructured vs. resource-aware agent policies on the same baseline.",
    href: "/writing/ai-coding-agents-token-optimization/",
    kind: "Engineering Workshop",
  },
  {
    slug: "mle-from-scratch-03-optimization-and-gradient-descent",
    title: "MLE from scratch #3 – Optimization, Gradient Descent, and why convergence is not enough",
    seoTitle: "MLE #3: Optimization and gradient descent",
    date: "2026-01-01",
    tags: ["mle-from-scratch", "machine-learning", "optimization", "gradient-descent"],
    summary:
      "Why numerical convergence does not guarantee useful generalization, how learning-rate and conditioning failures emerge, and how to diagnose training instability.",
    href: "/writing/mle-from-scratch-03-optimization-and-gradient-descent/",
    kind: "Article",
    sourceFile: "content/writing/mle-from-scratch-03-optimization-and-gradient-descent.md",
  },
  {
    slug: "mle-from-scratch-02-bias-variance-and-regularization",
    title: "MLE from scratch #2 – Bias, variance, and why training accuracy lies",
    seoTitle: "MLE #2: Bias, variance, and accuracy",
    date: "2025-12-26",
    tags: ["mle-from-scratch", "machine-learning", "bias-variance", "regularization"],
    summary:
      "How false confidence from strong training metrics leads to production generalization failure, and how regularization interacts with data and evaluation.",
    href: "/writing/mle-from-scratch-02-bias-variance-and-regularization/",
    kind: "Article",
    sourceFile: "content/writing/mle-from-scratch-02-bias-variance-and-regularization.md",
  },
  {
    slug: "mle-from-scratch-01-linear-regression",
    title: "MLE from scratch #1 - Linear regression beyond the textbook",
    seoTitle: "MLE #1: Linear regression",
    date: "2025-12-20",
    tags: ["mle-from-scratch", "machine-learning", "linear-regression"],
    summary:
      "Why classical linear models remain an essential baseline for production ML engineering, operational cost control, and system clarity.",
    href: "/writing/mle-from-scratch-01-linear-regression/",
    kind: "Article",
    sourceFile: "content/writing/mle-from-scratch-01-linear-regression.md",
  },
];

export const markdownArticles = migratedArticles.filter((a) => Boolean(a.sourceFile));

export function readHugoArticleBody(sourceFile: string): string[] {
  const repoRoot = resolve(process.cwd(), "..");
  const raw = readFileSync(join(repoRoot, sourceFile), "utf8");
  // Strip YAML frontmatter (--- ... ---) and split clean blocks
  const body = raw.replace(/^---[\s\S]*?---\s*/, "").trim();
  return body
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);
}
