export interface ServiceEntry {
  title: string;
  problems: string;
  deliverables: string[];
  supportingProjects: { label: string; href: string }[];
}

export const services: readonly ServiceEntry[] = [
  {
    title: "Applied AI Engineering",
    problems:
      "Moving machine learning models from notebooks into reliable, evaluable, and maintainable systems under real operational constraints.",
    deliverables: [
      "Problem framing, baseline design, and failure-mode evaluation suites",
      "End-to-end training, inference, and observability pipelines",
    ],
    supportingProjects: [
      { label: "MLE Fundamentals Lab", href: "/work/mle-fundamentals-lab/" },
      { label: "JACK", href: "/work/jack/" },
    ],
  },
  {
    title: "AI Architecture & Technical Advisory",
    problems:
      "Evaluating model vs. system trade-offs, latency/cost budgets, and governance boundaries before committing engineering resources.",
    deliverables: [
      "Architecture Decision Records (ADRs) and threat/risk boundary reviews",
      "Pragmatic build-vs-buy and evaluation strategy recommendations",
    ],
    supportingProjects: [
      { label: "KUWAKEN", href: "/work/kuwaken/" },
      { label: "JACK", href: "/work/jack/" },
    ],
  },
  {
    title: "Efficient Machine Learning & Computer Vision",
    problems:
      "Deploying real-time detection, classification, or segmentation models onto memory- and power-constrained edge GPUs.",
    deliverables: [
      "Compact model architecture design and hardware-grounded benchmarking",
      "Reproducible PyTorch/embedded inference evaluation protocols",
    ],
    supportingProjects: [
      { label: "EGENet", href: "/research/egenet/" },
      { label: "JetSeg", href: "/research/jetseg/" },
    ],
  },
  {
    title: "Agentic Engineering",
    problems:
      "Controlling scope drift, token cost, and verification quality when adopting AI coding agents in real software repositories.",
    deliverables: [
      "Two-gate governance workflows, repository contracts, and deterministic checks",
      "Measured A/B agent evaluation harnesses and context-budget guidelines",
    ],
    supportingProjects: [
      { label: "KUWAKEN", href: "/work/kuwaken/" },
      { label: "KARASU", href: "/work/karasu/" },
      { label: "AICA005 Workshop", href: "/writing/ai-coding-agents-token-optimization/" },
    ],
  },
  {
    title: "Research Prototyping",
    problems:
      "Turning emerging scientific ideas into reproducible, evidence-grounded prototypes without overclaiming maturity.",
    deliverables: [
      "Reproducible experimental repositories and bibliographic/evidence tooling",
      "Clear separation of demonstrated results, fixtures, and limitations",
    ],
    supportingProjects: [
      { label: "TAKO", href: "/work/tako/" },
      { label: "Research Publications", href: "/research/" },
    ],
  },
  {
    title: "Technical Workshops & Mentoring",
    problems:
      "Upskilling engineering teams on ML fundamentals, evaluation rigor, and resource-aware AI coding agent workflows.",
    deliverables: [
      "Hands-on repository labs with reproducible baselines and tests",
      "Structured mentoring for ML engineers and graduate researchers",
    ],
    supportingProjects: [
      { label: "Learn Hub", href: "/learn/" },
      { label: "AICA005 workshop", href: "/writing/ai-coding-agents-token-optimization/" },
    ],
  },
];
