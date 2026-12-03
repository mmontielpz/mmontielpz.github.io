export type ProjectMaturity =
  | "Active Framework"
  | "Active Workspace"
  | "Experimental CLI Preview"
  | "Stable CLI + Experimental RC"
  | "Peer-Reviewed Research"
  | "Research Preprint"
  | "Educational Lab";

export interface ProjectEntry {
  slug: string;
  name: string;
  tagline: string;
  domain: "Agentic Systems" | "Developer & Device Tools" | "Efficient Computer Vision" | "Education & Applied ML";
  maturity: ProjectMaturity;
  accent: string;
  featured: boolean;
  repoUrl: string;
  websiteUrl?: string;
  paperUrl?: string;
  caseStudyHref?: string;
  iconSrc?: string;
  iconPixelated?: boolean;
  problem: string;
  motivation: string;
  role: string;
  architecture: string;
  technologies: string[];
  decisions: string[];
  resultsAndLimitations: string[];
}

export const projects: readonly ProjectEntry[] = [
  {
    slug: "kuwaken",
    name: "KUWAKEN",
    tagline: "Open-source Agentic Engineering Framework for reliable, verifiable software engineering with AI agents.",
    domain: "Agentic Systems",
    maturity: "Active Framework",
    accent: "#38bdf8",
    featured: true,
    repoUrl: "https://github.com/mmontielpz/kuwaken",
    websiteUrl: "https://mmontielpz.github.io/kuwaken/",
    problem:
      "AI coding agents frequently drift from scope, skip verification, and leave unreviewed changes without clear governance or reproducible audit trails.",
    motivation:
      "Establish a disciplined, evidence-grounded engineering standard (two-gate governance, bounded execution, deterministic verification) reusable across open-source and research repositories.",
    role: "Creator & principal author — architecture, governance contracts, documentation, and verification workflows.",
    architecture:
      "Policy-driven workflow specifications, structured evidence custody, and deterministic CI/static verification patterns paired with an Astro/Starlight documentation site.",
    technologies: ["GitHub Actions", "Astro", "Starlight", "TypeScript", "Markdown", "Git"],
    decisions: [
      "Separate read-only auditing and candidate preparation (Gate 1) from irreversible merges and releases (Gate 2).",
      "Keep public claims strictly tied to reproducible verification outputs rather than marketing assertions.",
    ],
    resultsAndLimitations: [
      "Established Reference Pattern v3 used to standardize KARASU, TAKO, JACK, JetSeg, and EGENet.",
      "Active open-source framework; not a hosted commercial platform or autonomous unattended orchestrator.",
    ],
  },
  {
    slug: "karasu",
    name: "KARASU",
    tagline: "Local-first Agentic Engineering Workspace for native AI coding agents. Terminal-first, provider-agnostic by design.",
    domain: "Agentic Systems",
    maturity: "Active Workspace",
    accent: "#e11d48",
    featured: true,
    repoUrl: "https://github.com/mmontielpz/karasu",
    websiteUrl: "https://mmontielpz.github.io/karasu/",
    problem:
      "Developers coordinating multiple native CLI coding agents lack a clean local-first workspace that preserves human supervision without locking into one proprietary cloud vendor.",
    motivation:
      "Provide a terminal-first, provider-agnostic workspace for planning, inspecting, and supervising coding-agent workflows locally.",
    role: "Creator & principal engineer — product architecture, local workspace design, branding, and public documentation.",
    architecture:
      "Local-first workspace architecture with terminal-native workflow integration, obsidian-rose visual identity, and static documentation portal.",
    technologies: ["TypeScript", "Astro", "Starlight", "Terminal CLI", "GitHub Actions"],
    decisions: [
      "Prioritize provider-agnostic local supervision over cloud-hosted agent execution.",
      "Document current capabilities and planned integrations explicitly to avoid overclaiming.",
    ],
    resultsAndLimitations: [
      "Published canonical repository and documentation site at mmontielpz.github.io/karasu/.",
      "Under active development; not a production-certified enterprise IDE.",
    ],
  },
  {
    slug: "tako",
    name: "TAKO",
    tagline: "Local-first Scientific Research Workspace (ARDE) for bounded open-access literature discovery and bibliographic verification.",
    domain: "Agentic Systems",
    maturity: "Experimental CLI Preview",
    accent: "#a666f5",
    featured: true,
    repoUrl: "https://github.com/mmontielpz/tako",
    websiteUrl: "https://mmontielpz.github.io/tako/",
    iconSrc: "/projects/tako-icon.svg",
    iconPixelated: true,
    problem:
      "AI-assisted literature workflows often fabricate citations, blur verified sources with model guesses, and lock research state into opaque chat logs.",
    motivation:
      "Build a local-first Agentic Research Development Environment (ARDE) that enforces strict separation between verified bibliography and unverified candidates with explicit abstention.",
    role: "Creator & principal researcher-engineer — Python CLI, integrity contracts, Rust/Tauri desktop foundation, and Tokyo Scientific Wizard V3 identity.",
    architecture:
      "Two-layer repository: published zero-dependency Python CLI wheel (v0.1.0a3 on GitHub Releases) for bounded OpenAlex/arXiv/Crossref discovery and deterministic exports, plus an experimental Rust/Tauri/Preact desktop foundation on develop.",
    technologies: ["Python (stdlib)", "Rust", "Tauri 2", "Preact", "TypeScript", "OpenAlex / arXiv / Crossref"],
    decisions: [
      "Isolate verified references (references.bib) from candidates (references_candidates.bib) and abstain (INSUFFICIENT_EVIDENCE) when support is absent.",
      "Keep Scientific Information Sources strictly separated from AI coding assistants.",
    ],
    resultsAndLimitations: [
      "Published v0.1.0a3 CLI wheel on GitHub Releases; CI verified on Ubuntu (Python 3.9–3.14) and Windows.",
      "Experimental preview: no PDF parsing or semantic extraction in zero-dependency mode; desktop app is not yet a packaged release; no PyPI package.",
    ],
  },
  {
    slug: "jack",
    name: "JACK",
    tagline: "Fast, verifiable, least-privilege device connectivity toolkit with an OpenSSH CLI and experimental desktop pairing.",
    domain: "Developer & Device Tools",
    maturity: "Stable CLI + Experimental RC",
    accent: "#ff6b00",
    featured: true,
    repoUrl: "https://github.com/mmontielpz/jack",
    websiteUrl: "https://mmontielpz.github.io/jack/",
    iconSrc: "/projects/jack-icon.svg",
    problem:
      "Connecting personal Linux, macOS, and Windows workstations often forces a choice between fragile manual SSH setup or heavyweight cloud remote-desktop agents.",
    motivation:
      "Provide an auditable, least-privilege connectivity toolkit combining a zero-daemon OpenSSH/Tailscale CLI with short-lived, read-only desktop pairing.",
    role: "Creator & principal engineer — Bash CLI, Rust SPAKE2 + TLS 1.3 Easy Pairing crate, Tauri 2/React desktop preview, threat model, and qualification harness.",
    architecture:
      "Stable Bash CLI (v0.1.1) delegating to OpenSSH + optional Tailscale, paired with an experimental Rust/Tauri 2/React desktop app (v0.2.0-rc.1, bundle 0.1.0) using SPAKE2, RFC 9266 TLS 1.3 channel binding, 6-digit SAS, and explicit host approval.",
    technologies: ["Bash", "OpenSSH", "Tailscale", "Rust", "Tauri 2", "React", "SPAKE2", "TLS 1.3"],
    decisions: [
      "Restrict Easy Pairing strictly to session-only status.read scope — never grants a remote shell or file access.",
      "Keep manual SSH as a separate, explicitly configured path with zero background daemon.",
    ],
    resultsAndLimitations: [
      "Stable CLI v0.1.1 released; v0.2.0-rc.1 validated across Ubuntu/macOS/Windows CI and historical KVM VM / physical macOS->Linux runs.",
      "Easy Pairing has not undergone an independent third-party cryptographic audit; physical Windows 11 and macOS Intel remain deferred to campaign 015.",
    ],
  },
  {
    slug: "egenet",
    name: "EGENet",
    tagline: "Efficient GPU-embedded neural network for real-time traffic sign classification (SN Computer Science, 2025).",
    domain: "Efficient Computer Vision",
    maturity: "Peer-Reviewed Research",
    accent: "#85cddb",
    featured: true,
    repoUrl: "https://github.com/mmontielpz/egenet",
    paperUrl: "https://doi.org/10.1007/s42979-025-04634-6",
    caseStudyHref: "/research/egenet/",
    problem:
      "High-accuracy traffic sign classifiers often exceed latency and memory budgets on low-power embedded GPUs used in edge perception.",
    motivation:
      "Design and evaluate a compact CNN architecture tailored for real-time inference on embedded Jetson-class hardware.",
    role: "First author & lead researcher — architecture design, training/evaluation pipeline, embedded GPU benchmarking, and manuscript preparation.",
    architecture:
      "Lightweight convolutional classifier evaluated on GTSRB and deployed on NVIDIA Jetson embedded GPUs with TensorRT/PyTorch benchmarking.",
    technologies: ["Python", "PyTorch", "CUDA", "NVIDIA Jetson", "Computer Vision"],
    decisions: [
      "Preserve original scientific source files byte-identical and distinguish abstract-verified vs. manuscript-reported metrics.",
      "Document software licensing status transparently without asserting exclusive copyright beyond verified rights.",
    ],
    resultsAndLimitations: [
      "Published peer-reviewed article in SN Computer Science (Springer Nature, 2025, DOI: 10.1007/s42979-025-04634-6).",
      "Reported benchmark results reflect the paper's original experimental setup rather than independent third-party reproduction.",
    ],
  },
  {
    slug: "jetseg",
    name: "JetSeg",
    tagline: "Efficient real-time semantic segmentation model for low-power GPU-embedded systems (arXiv:2305.11419).",
    domain: "Efficient Computer Vision",
    maturity: "Research Preprint",
    accent: "#85cddb",
    featured: true,
    repoUrl: "https://github.com/mmontielpz/jetseg",
    paperUrl: "https://arxiv.org/abs/2305.11419",
    caseStudyHref: "/research/jetseg/",
    problem:
      "Dense pixel-level semantic segmentation models typically trade away real-time frame rates on low-power embedded GPUs.",
    motivation:
      "Explore an efficient encoder-decoder architecture balancing segmentation accuracy and embedded inference throughput.",
    role: "First author — model architecture, PyTorch implementation, embedded evaluation, and arXiv preprint.",
    architecture:
      "Compact semantic segmentation network implemented in PyTorch and evaluated on Cityscapes / embedded Jetson hardware.",
    technologies: ["Python", "PyTorch", "Semantic Segmentation", "Embedded GPU"],
    decisions: [
      "Preserve original scientific implementation and LICENSE byte-identical.",
      "Clearly label JetSeg as an arXiv preprint rather than a peer-reviewed journal article.",
    ],
    resultsAndLimitations: [
      "Public research repository and arXiv preprint (2023, DOI: 10.48550/arXiv.2305.11419).",
      "Preprint status; reported metrics reflect original manuscript experimental conditions.",
    ],
  },
  {
    slug: "mle-fundamentals-lab",
    name: "MLE Fundamentals Lab",
    tagline: "Companion open-source repository for the MLE from Scratch technical writing and teaching series.",
    domain: "Education & Applied ML",
    maturity: "Educational Lab",
    accent: "#85cddb",
    featured: false,
    repoUrl: "https://github.com/mmontielpz/mle-fundamentals-lab",
    problem:
      "Learners often jump directly to high-level frameworks without understanding bias-variance trade-offs, regularization, and optimization failure modes.",
    motivation:
      "Provide reproducible code companions paired with first-principles technical articles.",
    role: "Author & educator — curriculum design, code examples, and explanatory articles.",
    architecture: "Self-contained Python/NumPy notebooks and scripts paired with the MLE from Scratch article series.",
    technologies: ["Python", "NumPy", "Machine Learning", "Technical Writing"],
    decisions: [
      "Focus on failure modes, evaluation pitfalls, and engineering trade-offs over textbook derivations.",
    ],
    resultsAndLimitations: [
      "Public repository paired with 3 published articles on this website.",
      "Ongoing educational series.",
    ],
  },
  {
    slug: "aica005-django-agent-workshop",
    name: "AICA005: Resource-Aware AI Coding Agents",
    tagline: "Hands-on engineering workshop comparing unstructured vs. resource-aware AI coding agent workflows on a real Django issue.",
    domain: "Education & Applied ML",
    maturity: "Educational Lab",
    accent: "#85cddb",
    featured: false,
    repoUrl: "https://github.com/mmontielpz/aica005-django-agent-workshop",
    caseStudyHref: "/writing/ai-coding-agents-token-optimization/",
    problem:
      "Unstructured prompting leads coding agents to over-read repositories, burn token budgets, and produce fragile patches.",
    motivation:
      "Teach engineers how to compare agent policies systematically using the same baseline, tests, measured tokens, and evidence.",
    role: "Workshop designer & instructor — Django issue lab, A/B experiment protocol, and interactive portal.",
    architecture:
      "Public GitHub workshop repository paired with an interactive Next.js learning portal and GitHub Codespaces handoff.",
    technologies: ["Python", "Django", "AI Coding Agents", "Next.js", "GitHub Codespaces"],
    decisions: [
      "Label browser-side teaching fixtures explicitly as synthetic while routing real runs to the public workshop repository.",
    ],
    resultsAndLimitations: [
      "Public workshop starter kit and integrated interactive learning portal on this site.",
      "No student counts or completion metrics claimed without verified records.",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return projects.find((p) => p.slug === slug);
}
