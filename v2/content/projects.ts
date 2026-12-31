import { autonomoMini } from "./autonomo-mini";
import { physicalAiProject } from "./physical-ai";

export type ProjectMaturity =
  | "Experimental Alpha"
  | "Experimental Pre-Alpha"
  | "Experimental CLI Preview"
  | "Stable CLI + Experimental RC"
  | "Peer-Reviewed Research"
  | "Research Preprint"
  | "R&D Prototype"
  | "Institutional R&D"
  | "Educational Lab";

export interface ProjectEntry {
  slug: string;
  name: string;
  tagline: string;
  domain: "Industry Engineering Project" | "Institutional & Doctoral Research" | "Agentic Systems" | "Developer & Device Tools" | "Efficient Computer Vision" | "Education & Applied ML";
  maturity: ProjectMaturity;
  accent: string;
  featured: boolean;
  repoUrl?: string;
  websiteUrl?: string;
  paperUrl?: string;
  caseStudyHref?: string;
  iconSrc?: string;
  iconPixelated?: boolean;
  industry?: {
    organization: string;
    year: number;
    subtitle: string;
    contributions: string[];
  };
  problem: string;
  motivation: string;
  role: string;
  architecture: string;
  technologies: string[];
  decisions: string[];
  resultsAndLimitations: string[];
}

export const projects: readonly ProjectEntry[] = [
  physicalAiProject,
  {
    slug: autonomoMini.slug,
    name: autonomoMini.name,
    tagline: autonomoMini.tagline,
    domain: "Institutional & Doctoral Research",
    maturity: "Institutional R&D",
    accent: "#85cddb",
    featured: true,
    problem: "A scale autonomous vehicle needs a safe, repeatable environment for testing software before and alongside work on hardware.",
    motivation: "Build a simulation foundation for the autoNOMO Mini and study perception and driver assistance on the platform.",
    role: "Individual simulation engineering in 2017; team and coauthored research afterwards.",
    architecture: "ROS and Gazebo simulation with a C++ command interface, simulated LiDAR and camera, Hector SLAM, and RViz.",
    technologies: [...autonomoMini.technologies],
    decisions: ["Keep manual teleoperation and simulated sensing as separate, inspectable paths."],
    resultsAndLimitations: ["Simulation and research experiments; no validated autonomous driving."],
  },
  {
    slug: "kuwaken",
    name: "KUWAKEN",
    tagline: "Evidence before acceptance. Deterministic verification for AI-assisted software engineering.",
    domain: "Agentic Systems",
    maturity: "Experimental Alpha",
    accent: "#38bdf8",
    featured: true,
    repoUrl: "https://github.com/mmontielpz/kuwaken",
    websiteUrl: "https://miguelmontiel.com/kuwaken/",
    iconSrc: "/projects/kuwaken-dark.svg",
    problem:
      "A coding agent reporting that it finished is a claim. It does not show what changed or whether the agreed checks passed.",
    motivation:
      "Keep the agent's claim, the verification and the human acceptance separate, using only Git and declared checks.",
    role: "Creator and maintainer: design, documentation and verification; built with substantial AI assistance.",
    architecture:
      "A provider-independent Python CLI: you approve a list of paths and checks, work with your own agent, then it compares the Git changes, runs the checks and records the result with a digest. It does not orchestrate or sandbox agents.",
    technologies: ["GitHub Actions", "Python", "Git", "Astro", "Starlight", "TypeScript", "Markdown"],
    decisions: [
      "Narrowed a broader agentic framework toward verification after two security advisories and a measured trial: the security release removes the affected operations, and a smaller core stays frozen and unpublished.",
      "Fixed the decision rule before the paired trial and published that it was not met.",
      "Removed a result-verification command from an unpublished candidate because it could report an outdated result as current.",
    ],
    resultsAndLimitations: [
      "In a paired trial (three tasks, one person) the rule was not met: 25 prompts and commands with the tool against 3 without.",
      "The published pre-release has known high-severity vulnerabilities; a security release awaits independent review.",
      "No detection in real work was attributable to the tool.",
      "Experimental, tested on Linux only and in maintenance. No productivity, security or production-readiness claim.",
    ],
  },
  {
    slug: "karasu",
    name: "KARASU",
    tagline: "Local-first Agentic Engineering Workspace for native AI coding agents. Terminal-first, provider-agnostic by design.",
    domain: "Agentic Systems",
    maturity: "Experimental Pre-Alpha",
    accent: "#e11d48",
    featured: true,
    repoUrl: "https://github.com/mmontielpz/karasu",
    websiteUrl: "https://miguelmontiel.com/karasu/",
    problem:
      "Developers coordinating multiple native CLI coding agents lack a clean local-first workspace that preserves human supervision without locking into one proprietary cloud vendor.",
    motivation:
      "Provide a terminal-first, provider-agnostic workspace for planning, inspecting, and supervising coding-agent workflows locally.",
    role: "Creator and principal engineer: product architecture, local workspace design, branding, and public documentation.",
    architecture:
      "Local-first workspace architecture with terminal-native workflow integration, obsidian-rose visual identity, and static documentation portal.",
    technologies: ["TypeScript", "Astro", "Starlight", "Terminal CLI", "GitHub Actions"],
    decisions: [
      "Prioritize provider-agnostic local supervision over cloud-hosted agent execution.",
      "Document current capabilities and planned integrations explicitly to avoid overclaiming.",
    ],
    resultsAndLimitations: [
      "Published canonical repository and documentation site at miguelmontiel.com/karasu/.",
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
    websiteUrl: "https://miguelmontiel.com/tako/",
    iconSrc: "/projects/tako-icon.svg",
    iconPixelated: true,
    problem:
      "AI-assisted literature workflows often fabricate citations, blur verified sources with model guesses, and lock research state into opaque chat logs.",
    motivation:
      "Build a local-first Agentic Research Development Environment (ARDE) that enforces strict separation between verified bibliography and unverified candidates with explicit abstention.",
    role: "Creator and principal researcher-engineer: Python CLI, integrity contracts, Rust/Tauri desktop foundation, and Tokyo Scientific Wizard V3 identity.",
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
    websiteUrl: "https://miguelmontiel.com/jack/",
    iconSrc: "/projects/jack-icon.svg",
    problem:
      "Connecting personal Linux, macOS, and Windows workstations often forces a choice between fragile manual SSH setup or heavyweight cloud remote-desktop agents.",
    motivation:
      "Provide an auditable, least-privilege connectivity toolkit combining a zero-daemon OpenSSH/Tailscale CLI with short-lived, read-only desktop pairing.",
    role: "Creator and principal engineer: Bash CLI, Rust SPAKE2 + TLS 1.3 Easy Pairing crate, Tauri 2/React desktop preview, threat model, and qualification harness.",
    architecture:
      "Stable Bash CLI (v0.1.1) delegating to OpenSSH + optional Tailscale, paired with an experimental Rust/Tauri 2/React desktop app (v0.2.0-rc.1, bundle 0.1.0) using SPAKE2, RFC 9266 TLS 1.3 channel binding, 6-digit SAS, and explicit host approval.",
    technologies: ["Bash", "OpenSSH", "Tailscale", "Rust", "Tauri 2", "React", "SPAKE2", "TLS 1.3"],
    decisions: [
      "Restrict Easy Pairing strictly to session-only status.read scope. It never grants a remote shell or file access.",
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
    tagline: "Peer-reviewed research on efficient traffic-sign classification and model inference on embedded GPUs.",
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
    role: "First author of the collaborative study. Primary technical and research contribution (self-reported); the publication presents the work collectively.",
    architecture:
      "Compact PyTorch classifier using Efficient Blocks and asymmetric dilated separable convolutions. The manuscript reports classification results and separate model-inference measurements on Jetson devices.",
    technologies: ["Python", "PyTorch", "NVIDIA Jetson", "Computer Vision"],
    decisions: [
      "Preserve original scientific source files byte-identical and distinguish abstract-verified vs. manuscript-reported metrics.",
      "Document software licensing status transparently without asserting exclusive copyright beyond verified rights.",
    ],
    resultsAndLimitations: [
      "Peer-reviewed article in SN Computer Science (Springer Nature, DOI: 10.1007/s42979-025-04634-6).",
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
    role: "First author. Technical development, PyTorch implementation, experimentation, and analysis with collaborators.",
    architecture:
      "JetNet encoder and RegSeg-derived decoder implemented in PyTorch. The preprint reports experiments on CamVid and evaluation on workstation and Jetson GPUs.",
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
    role: "Author and educator: curriculum design, code examples, and explanatory articles.",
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
    caseStudyHref: "/writing/ai-coding-agents-token-optimization/",
    problem:
      "Unstructured prompting leads coding agents to over-read repositories, burn token budgets, and produce fragile patches.",
    motivation:
      "Teach engineers how to compare agent policies systematically using the same baseline, tests, measured tokens, and evidence.",
    role: "Workshop designer and instructor: Django issue lab, A/B experiment protocol, and workshop page.",
    architecture:
      "A workshop built around a private lab repository, with a public overview page on this site.",
    technologies: ["Python", "Django", "AI Coding Agents", "Next.js", "GitHub Codespaces"],
    decisions: [
      "Compare both strategies against the same baseline, tests, and measured tokens.",
    ],
    resultsAndLimitations: [
      "Public workshop overview on this site. The lab repository is private.",
      "No student counts or completion metrics claimed without verified records.",
    ],
  },
];

/** The research page that supersedes a project summary, if there is one. */
export function researchPage(project: ProjectEntry) {
  return project.caseStudyHref?.startsWith("/research/") ? project.caseStudyHref : undefined;
}

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return projects.find((p) => p.slug === slug);
}
