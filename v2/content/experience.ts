import { publicationByDoi, publicationDateLabel } from "./publications";

export type EvidenceLink = { label: string; href: string };

export const orcidRecord = { label: "ORCID record", href: "https://orcid.org/0000-0001-5367-9801" };
export const githubProfile = { label: "GitHub profile", href: "https://github.com/mmontielpz" };

export interface ExperienceEntry {
  id: string;
  start: string;
  period: string;
  role: string;
  organization: string;
  summary: string;
  evidence: readonly EvidenceLink[];
  featured?: boolean;
}

export const itjRole = {
  id: "career-heading",
  start: "2024-04-15",
  period: "April 15, 2024 – Present",
  role: "AI Engineering Manager",
  organization: "ITJ Solutions",
  summary: "I lead an engineering team and work hands-on in AI engineering, applied research, and solution architecture, from early experiments through technical review.",
  evidence: [orcidRecord, { label: "Applied AI focus areas", href: "/experience/#applied-ai-heading" }],
  featured: true,
} satisfies ExperienceEntry;

export const experience: readonly ExperienceEntry[] = [
  itjRole,
  {
    id: "uabc-teaching",
    start: "2023-09",
    period: "September 2023 – June 2024",
    role: "Associate Professor",
    organization: "Universidad Autónoma de Baja California (UABC)",
    summary: "Taught and mentored engineering students in algorithms, Python, and applied computing.",
    evidence: [orcidRecord, { label: "Teaching and workshops", href: "/learn/" }],
  },
  {
    id: "citedi-graduate-research",
    start: "2018-09",
    period: "September 2018 – July 2023",
    role: "Graduate Researcher",
    organization: "CITEDI-IPN",
    summary: "Collaborated on embedded computer vision research, including traffic-sign detection and classification and efficient semantic segmentation for GPU-constrained hardware.",
    evidence: [{ label: "Doctoral research case study", href: "/research/traffic-sign-detection/" }, { label: "Traffic-sign detection paper", href: publicationByDoi("10.1109/ACCESS.2021.3097969").url }, { label: "JetSeg case study", href: "/research/jetseg/" }],
  },
  {
    id: "citedi-internship",
    start: "2017-01",
    period: "January – May 2017",
    role: "Research Intern",
    organization: "CITEDI-IPN",
    summary: "Contributed C++ software development and Gazebo simulation to the team’s AutoNOMO Mini research platform.",
    evidence: [{ label: "autoNOMO Mini case study", href: "/work/autonomo-mini/" }],
  },
  {
    id: "open-source-research",
    start: "2020",
    period: "2020 – Present",
    role: "Independent Researcher & Open-Source Builder",
    organization: "KUWAKEN, KARASU, TAKO, and JACK",
    summary: "I build open-source tools for AI-assisted engineering, reproducible research, and device connectivity.",
    evidence: [githubProfile, { label: "Open-source projects", href: "/work/" }],
  },
];

export interface EducationEntry {
  id: string;
  sortDate: string;
  period: string;
  degree: string;
  institution: string;
  description?: string;
  evidence: readonly EvidenceLink[];
}

export const education: readonly EducationEntry[] = [
  {
    id: "mba",
    sortDate: "2026",
    period: "In progress",
    degree: "MBA in Senior Management and Leadership",
    institution: "CETYS Universidad",
    evidence: [],
  },
  {
    id: "cybersecurity-diploma",
    sortDate: "2026",
    period: "2026 · Completed",
    degree: "Diploma in Cybersecurity",
    institution: "ICOHS College",
    evidence: [],
  },
  {
    id: "education-heading",
    sortDate: "2023",
    period: "2020 – 2023",
    degree: "Doctorate in Digital Systems (Ph.D.)",
    institution: "CITEDI-IPN",
    description: "Thesis advisors: Dr. Moisés Sánchez Adame and Dr. Ulises Orozco Rosas.",
    evidence: [orcidRecord],
  },
  {
    id: "masters",
    sortDate: "2020",
    period: "2018 – 2020",
    degree: "Master of Science in Digital Systems (M.Sc.)",
    institution: "CITEDI-IPN",
    evidence: [orcidRecord],
  },
  {
    id: "engineering-degree",
    sortDate: "2017",
    period: "2012 – 2017",
    degree: "Computer Engineer (B.Eng.)",
    institution: "Universidad Autónoma de Baja California (UABC)",
    evidence: [orcidRecord],
  },
];

export const appliedAIFocus = "Technical leadership and collaborative engineering across enterprise generative AI, document intelligence, predictive analytics, and agentic AI systems.";

export const technicalExperience = [
  { area: "Generative and agentic AI", detail: "Retrieval-augmented generation (RAG), embeddings, LangChain, LangGraph, and Model Context Protocol (MCP)" },
  { area: "Cloud engineering and delivery", detail: "AWS Bedrock, EC2, S3, Lambda, ECS/EKS, FastAPI, Docker, CI/CD, and Terraform" },
  { area: "Technical training", detail: "PyTorch, convolutional neural networks (CNNs), Claude, and GitHub Copilot" },
] as const;

export const professionalDevelopment = [
  "Claude Certified Architect preparation program, ITJ internal training (2026)",
  "ITJ Leadership University (2024–2026)",
  "Performance evaluation and improvement plan training for managers, ITJ (2025–2026)",
] as const;

export const academicService = [
  "Peer reviewer for Neural Computing and Applications and Cybernetics and Systems (2024)",
  "External research collaboration",
  "University teaching and technical workshops",
] as const;

export const honors = [
  { year: "2019", title: "Best Paper Award, CI2T", detail: "Traffic-sign image preprocessing. Shared with coauthors." },
  { year: "2019", title: "Top-ten prize, Digital Baja Online Hackathon", detail: "Awarded in my field at the healthcare-access hackathon certified by UC San Diego." },
  { year: "2018", title: "Second place, category D, BajaBot", detail: "Creative robotics tournament, Tijuana." },
  { year: "2017", title: "Fourth place, national scale autonomous vehicle competition", detail: "Team result with CITEDI-IPN AutoNOMOS." },
] as const;

export const workshops = [
  { date: "March 5–6, 2025", title: "Build and train CNNs for image classification with PyTorch", venue: "ITJ miCoach, online, co-instructor" },
  { date: "November 19–20, 2024", title: "Practical deep learning with PyTorch bootcamp", venue: "ITJ miCoach, online, co-instructor" },
  { date: "December 3, 2022", title: "Introduction to artificial intelligence and deep learning", venue: "Universidad de Tijuana" },
  { date: "November 9, 2022", title: "Applications of machine learning and data science", venue: "CITEDI-IPN" },
] as const;

export const selectedTalks = [
  { date: "September 5, 2024", title: "Deep understanding of deep learning", venue: "ITJ miCoach Tech Talk, online, co-speaker" },
  { date: "February 14, 2023", title: "The science behind autonomous vehicles", venue: "Universidad Politécnica de Baja California" },
  { date: "December 3, 2022", title: "Artificial intelligence and autonomous vehicles", venue: "Universidad de Tijuana" },
  { date: "November 2022", title: "Autumn Seminar on Digital Systems", venue: "Universidad Tecnológica de Tijuana" },
  { date: "October 2022", title: "Advances in autonomous vehicles", venue: "El Trompo interactive museum" },
  { date: "May 17, 2021", title: "Deep learning object detection for autonomous vehicles", venue: "CETYS Universidad" },
  { date: "November 24, 2020", title: "Deep learning hardware accelerators for autonomous vehicle tasks", venue: "CITEDI-IPN" },
] as const;

// "Listed presenter" only where the slides or certificate name Miguel as presenting; otherwise "Coauthor".
export const conferencePresentations = [
  { date: "2023", title: "Computer-aided diagnosis for COVID-19 with quantum computing and transfer learning", venue: "ISCI", role: "Coauthor" },
  { date: "2023", title: "Quantum computing meets skin cancer diagnosis", venue: "SPIE Optics and Photonics", role: "Coauthor" },
  { date: "2022", title: "Quanvolutional neural network LeNet5 applied to MNIST", venue: "ISCI", role: "Coauthor" },
  { date: "2019", title: "Deep learning for traffic-sign detection in embedded systems", venue: "Workshop on Computational Intelligence", role: "Coauthor" },
  { date: "2019", title: "Evaluation of algorithms for traffic sign detection", venue: "SPIE Optics and Photonics", role: "Listed presenter with coauthors" },
  { date: "2019", title: "Image preprocessing for traffic signs", venue: "CI2T", role: "Listed presenter with coauthors" },
  { date: "2017", title: "Motion simulation for AutoNOMOS Mini with Gazebo", venue: "Congreso Vértice", role: "Presenter" },
] as const;

export const languageAssessment = "English · B2+ on a formal assessment";

export const historicalResearch = {
  title: "Autonomous vehicle perception and robotics",
  summary: "At CITEDI-IPN, I took part in the AutoNOMOS model-car project and in BajaBot robotics activities. The team’s CONATIC 8.0 presentation materials cover ROS and Gazebo simulation for an experimental vehicle. This work led into research on traffic-sign detection and road-scene segmentation.",
  evidence: [
    { label: "CITEDI-IPN research facilities and AutoNOMOS", href: "https://www.citedi.mx/portal/investigacion.php" },
    { label: "IPN’s BajaBot 2018 coverage", href: "https://www.repositoriodigital.ipn.mx/jspui/bitstream/123456789/24533/1/GacetaQui_1420.pdf#page=11" },
  ],
} as const;

export const researchTalkPrograms = [
  {
    id: "citedi-spring-seminar",
    sortDate: "2023-05-17",
    period: "May 17, 2023",
    title: "AI behind autonomous vehicle technology",
    context: "CITEDI-IPN spring seminar · Program listing",
    evidence: [],
  },
  {
    id: "citedi-open-science",
    sortDate: "2021-12-02",
    period: "December 2, 2021",
    title: "Intelligent algorithms for autonomous vehicles",
    context: "CITEDI-IPN Ciencia Abierta · Program listing",
    evidence: [{ label: "Event program", href: "https://citedi.mx/ciencia_abierta_computacion/files/Ciencia%20abierta_poster_Citedi_QR.pdf#page=2" }],
  },
] as const;

const proceedingsDois = [
  "10.1117/12.3111931",
  "10.1109/TEMSCONLATAM65810.2025.11238838",
  "10.1117/12.3063965",
  "10.1117/12.3064112",
  "10.1117/12.3027860",
  "10.1117/12.2675446",
  "10.1117/12.2529709",
] as const;

export const talksAndProceedings = proceedingsDois.map((doi) => {
  const publication = publicationByDoi(doi);
  return {
    id: `proceedings-${doi.split("/").at(-1)}`,
    sortDate: publication.published,
    period: publicationDateLabel(publication),
    role: "Proceedings contributor",
    event: publication.venue,
    topic: publication.title,
    evidence: [{ label: "Proceedings record", href: publication.url }],
  };
});

export const publicWorkshop = {
  id: "talks",
  sortDate: "2026",
  period: "2026",
  role: "Workshop author",
  event: "AICA005 Engineering Workshop",
  topic: "Resource-aware AI coding agents",
  description: "I authored a workshop comparing two coding-agent workflows using the same Django task and verification criteria.",
  evidence: [{ label: "Workshop overview", href: "/writing/ai-coding-agents-token-optimization/" }],
} as const;
