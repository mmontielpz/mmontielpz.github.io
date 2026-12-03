export interface ExperienceEntry {
  period: string;
  role: string;
  organization: string;
  focus: "Technical Leadership & Management" | "Academic & Teaching" | "Research & Open Source";
  summary: string;
  highlights: string[];
  source: string;
}

export interface EducationEntry {
  period: string;
  degree: string;
  institution: string;
  source: string;
}

/**
 * Verified public career and education history from ORCID (0000-0001-5367-9801)
 * and public GitHub repositories. Private client details and unverified dates are omitted.
 */
export const experience: readonly ExperienceEntry[] = [
  {
    period: "2024 – Present",
    role: "AI Engineering & Data Science Leadership",
    organization: "ITJ",
    focus: "Technical Leadership & Management",
    summary:
      "Leading applied AI and data science engineering initiatives at ITJ (ORCID records start as Data Science Manager in 2024; subsequent internal leadership progression is maintained without inferred transition dates).",
    highlights: [
      "Hands-on technical leadership and engineering management across applied machine learning and AI systems.",
      "Bridging research-informed modeling choices with operational, latency, and maintainability constraints.",
    ],
    source: "ORCID public record (2024 start) + owner-confirmed leadership progression",
  },
  {
    period: "2023 – 2024",
    role: "Associate Professor",
    organization: "Universidad Autónoma de Baja California (UABC)",
    focus: "Academic & Teaching",
    summary:
      "University-level teaching, research mentoring, and applied machine learning / computer vision collaboration.",
    highlights: [
      "Taught and mentored engineering students in machine learning, computer vision, and applied computing.",
      "Co-authored peer-reviewed publications and conference papers with academic collaborators.",
    ],
    source: "ORCID public employment record",
  },
  {
    period: "2020 – Present",
    role: "Independent Researcher & Open-Source Builder",
    organization: "Open-Source Ecosystem (KUWAKEN, KARASU, TAKO, JACK)",
    focus: "Research & Open Source",
    summary:
      "Designing and maintaining open-source agentic engineering tools, reproducible scientific workspaces, device connectivity utilities, and educational labs.",
    highlights: [
      "Authored KUWAKEN, KARASU, TAKO, and JACK under explicit verification and security-disclosure standards.",
      "Published 18 peer-reviewed papers, book chapters, conference proceedings, and preprints (2019–2026) in embedded AI, computer vision, and hybrid quantum-classical machine learning.",
    ],
    source: "GitHub & ORCID public records",
  },
];

export const education: readonly EducationEntry[] = [
  {
    period: "2020 – 2023",
    degree: "Doctorate in Digital Systems (Ph.D.)",
    institution: "Instituto Politécnico Nacional (IPN)",
    source: "ORCID public education record",
  },
  {
    period: "2018 – 2020",
    degree: "Master of Science in Digital Systems (M.Sc.)",
    institution: "Instituto Politécnico Nacional (IPN)",
    source: "ORCID public education record",
  },
  {
    period: "2012 – 2017",
    degree: "Computer Engineer (B.Eng.)",
    institution: "Autonomous University of Baja California (UABC)",
    source: "ORCID public education record",
  },
];

export interface TalkEntry {
  year: number;
  role: "Author / Proceedings Contributor" | "Workshop Author";
  event: string;
  topic: string;
  url: string;
}

/**
 * Verified public conference proceedings and workshop materials only.
 * Explicitly distinguishes proceedings authorship from unverified live talks.
 */
export const talksAndProceedings: readonly TalkEntry[] = [
  {
    year: 2026,
    role: "Author / Proceedings Contributor",
    event: "SPIE Photonics for Quantum (PfQ)",
    topic: "Hybrid continuous-variable photonic QNNs for medical imaging under realistic Gaussian and readout constraints",
    url: "https://doi.org/10.1117/12.3111931",
  },
  {
    year: 2026,
    role: "Workshop Author",
    event: "AICA005 Engineering Workshop",
    topic: "Resource-Aware AI Coding Agents: controlled A/B token optimization on a real Django issue",
    url: "/writing/ai-coding-agents-token-optimization/",
  },
  {
    year: 2025,
    role: "Author / Proceedings Contributor",
    event: "IEEE TEMSCON LATAM",
    topic: "Data Extraction Techniques in Social Media to Detect Public Opinion on Forced Migration",
    url: "https://doi.org/10.1109/TEMSCONLATAM65810.2025.11238838",
  },
  {
    year: 2025,
    role: "Author / Proceedings Contributor",
    event: "SPIE Optics and Photonics for Information Processing",
    topic: "Embedded vision transformers for industrial welding defect detection & multiview 2D-3D spine lesion MR classification",
    url: "https://doi.org/10.1117/12.3063965",
  },
  {
    year: 2024,
    role: "Author / Proceedings Contributor",
    event: "SPIE Optics and Photonics for Information Processing XVIII",
    topic: "Weight adjustment of the quantum layer in a hybrid model for skin cancer image classification",
    url: "https://doi.org/10.1117/12.3027860",
  },
  {
    year: 2023,
    role: "Author / Proceedings Contributor",
    event: "SPIE Optics and Photonics for Information Processing XVII",
    topic: "Quantum computing meets skin cancer diagnosis",
    url: "https://doi.org/10.1117/12.2675446",
  },
  {
    year: 2019,
    role: "Author / Proceedings Contributor",
    event: "SPIE Optics and Photonics for Information Processing XIII",
    topic: "Evaluation of algorithms for traffic sign detection",
    url: "https://doi.org/10.1117/12.2529709",
  },
];
