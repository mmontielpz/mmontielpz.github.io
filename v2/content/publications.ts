export type PublicationType = "Peer-reviewed journal" | "Journal article" | "Conference paper" | "Book chapter" | "Preprint";

export interface PublicationEntry {
  title: string;
  authors: string;
  type: PublicationType;
  venue: string;
  published: string;
  issueYear?: number;
  /** Absent for records without a DOI; give reference and url instead. */
  doi?: string;
  reference?: string;
  url: string;
  caseStudyHref?: string;
  repoUrl?: string;
}

// Publication dates prefer first online publication where the DOI record supplies it.
export const publicationVerificationDate = "2026-12-15";

// Read from the owner's public Google Scholar profile; refresh the date with the numbers.
export const scholarMetrics = { retrieved: "December 15, 2026", citations: 158, hIndex: 6, i10Index: 4 } as const;

export const publications: readonly PublicationEntry[] = [
  {
    title: "Hybrid continuous-variable photonic QNNs for medical imaging under realistic Gaussian and readout constraints",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Miguel Lopez-Montiel, Oscar Castillo",
    type: "Conference paper",
    venue: "Photonics for Quantum 2026",
    published: "2026-07-22",
    doi: "10.1117/12.3111931",
    url: "https://doi.org/10.1117/12.3111931",
  },
  {
    title: "Gaussian continuous-variable quantum neural networks for MedMNIST classification",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Oscar Castillo, Miguel Lopez-Montiel",
    type: "Peer-reviewed journal",
    venue: "Physica Scripta",
    published: "2026-06-24",
    doi: "10.1088/1402-4896/ae7bd1",
    url: "https://doi.org/10.1088/1402-4896/ae7bd1",
  },
  {
    title: "LiteSpineNet Integrates Quantum Computing for Spinal Fracture Diagnosis",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Oscar Castillo, Miguel Lopez-Montiel",
    type: "Preprint",
    venue: "Preprints.org",
    published: "2026-03-27",
    doi: "10.20944/preprints202603.2213.v1",
    url: "https://doi.org/10.20944/preprints202603.2213.v1",
  },
  {
    title: "Traffic Sign Classification Using Real-Time GPU-Embedded Systems",
    authors: "Miguel Lopez-Montiel, Ulises Orozco-Rosas, Moisés Sánchez-Adame, Oscar Montiel, Kenia Picos, Juan J. Tapia",
    type: "Peer-reviewed journal",
    venue: "SN Computer Science",
    published: "2025-12-18",
    doi: "10.1007/s42979-025-04634-6",
    url: "https://doi.org/10.1007/s42979-025-04634-6",
    caseStudyHref: "/research/egenet/",
    repoUrl: "https://github.com/mmontielpz/egenet",
    issueYear: 2026,
  },
  {
    title: "Hybrid Quantum Convolutional Network for Spine Fracture Classification",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Oscar Castillo, Miguel Lopez-Montiel",
    type: "Book chapter",
    venue: "Artificial Intelligence and Quantum Computing: Early Innovations. Volume 1",
    published: "2025-10-01",
    doi: "10.1007/978-3-031-85614-3_1",
    url: "https://doi.org/10.1007/978-3-031-85614-3_1",
  },
  {
    title: "RSNA 2024: Multi-view Quantum Deep Learning Model for Degenerative Lumbar Spine Classification",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Oscar Castillo, Miguel Lopez",
    type: "Book chapter",
    venue: "Artificial Intelligence and Quantum Computing: Early Innovations. Volume 1",
    published: "2025-10-01",
    doi: "10.1007/978-3-031-85614-3_2",
    url: "https://doi.org/10.1007/978-3-031-85614-3_2",
  },
  {
    title: "Glioma Segmentation in T1-Weighted MRI Images Using Deep Learning",
    authors: "Fernando Morquecho Lara, Oscar Montiel, Miguel López Montiel, Moisés Sánchez Adame",
    type: "Book chapter",
    venue: "Artificial Intelligence and Quantum Computing: Early Innovations. Volume 1",
    published: "2025-10-01",
    doi: "10.1007/978-3-031-85614-3_4",
    url: "https://doi.org/10.1007/978-3-031-85614-3_4",
  },
  {
    title: "Benchmarking ML, DL, and Transformer Models for Document Classification",
    authors: "Ricardo Rioda Santiago, Antonio Contreras Ortiz, Claudia Tona, Miguel Lopez-Montiel",
    type: "Book chapter",
    venue: "Artificial Intelligence and Quantum Computing: Early Innovations. Volume 1",
    published: "2025-10-01",
    doi: "10.1007/978-3-031-85614-3_18",
    url: "https://doi.org/10.1007/978-3-031-85614-3_18",
  },
  {
    title: "Embedded vision transformers for industrial welding defect detection",
    authors: "Ricardo Rioda Santiago, Antonio Contreras Ortiz, Miguel Angel Lopez-Montiel, Victor H. Díaz Ramírez",
    type: "Conference paper",
    venue: "Optics and Photonics for Information Processing XIX",
    published: "2025-09-16",
    doi: "10.1117/12.3063965",
    url: "https://doi.org/10.1117/12.3063965",
  },
  {
    title: "Multiview hybrid 2D-3D CNN with transformer-based feature fusion for spine lesion classification in MR",
    authors: "Daniel A. Lopez Montiel, Oscar Humberto Montiel Ross, Miguel Angel Lopez-Montiel, Oscar Castillo Lopez",
    type: "Conference paper",
    venue: "Optics and Photonics for Information Processing XIX",
    published: "2025-09-16",
    doi: "10.1117/12.3064112",
    url: "https://doi.org/10.1117/12.3064112",
  },
  {
    title: "Data Extraction Techniques in Social Media to Detect Public Opinion on Forced Migration: A Systematic Literature Review",
    authors: "Katherynne Plessmann, Margarita Ramírez Ramírez, Josue-Miguel Flores Parra, Miguel Lopez-Montiel",
    type: "Conference paper",
    venue: "2025 IEEE Technology and Engineering Management Society (TEMSCON LATAM)",
    published: "2025-06-18",
    doi: "10.1109/TEMSCONLATAM65810.2025.11238838",
    url: "https://doi.org/10.1109/TEMSCONLATAM65810.2025.11238838",
  },
  {
    title: "A Comparative Analysis of Convolutional Neural Networks for Skin Cancer Classification",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Miguel Lopez-Montiel, Oscar Castillo",
    type: "Book chapter",
    venue: "Modern Artificial Intelligence Based on Soft Computing Techniques",
    published: "2025-06-04",
    doi: "10.1007/978-3-031-88279-1_1",
    url: "https://doi.org/10.1007/978-3-031-88279-1_1",
  },
  {
    title: "Multiclass Evaluation of Vision Transformers for Industrial Welding Defect Detection",
    authors: "Antonio Contreras Ortiz, Ricardo Rioda Santiago, Daniel E. Hernandez, Miguel Lopez-Montiel",
    type: "Peer-reviewed journal",
    venue: "Mathematical and Computational Applications",
    published: "2025-02-28",
    doi: "10.3390/mca30020024",
    url: "https://doi.org/10.3390/mca30020024",
  },
  {
    title: "Weight adjustment of the quantum layer in a hybrid model for skin cancer image classification",
    authors: "Daniel Alejandro Lopez Montiel, Oscar Humberto Montiel Ross, Miguel Angel Lopez-Montiel, Oscar Castillo Lopez",
    type: "Conference paper",
    venue: "Optics and Photonics for Information Processing XVIII",
    published: "2024-09-30",
    doi: "10.1117/12.3027860",
    url: "https://doi.org/10.1117/12.3027860",
  },
  {
    title: "Computer Aided Diagnosis for COVID-19 with Quantum Computing and Transfer Learning",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Miguel Lopez-Montiel, Oscar Castillo",
    type: "Book chapter",
    venue: "New Horizons for Fuzzy Logic, Neural Networks and Metaheuristics",
    published: "2024-05-22",
    doi: "10.1007/978-3-031-55684-5_6",
    url: "https://doi.org/10.1007/978-3-031-55684-5_6",
  },
  {
    title: "Quantum computing meets skin cancer diagnosis",
    authors: "Daniel A. Lopez Montiel, Oscar H. Montiel, Miguel A. Lopez Montiel, Oscar Castillo",
    type: "Conference paper",
    venue: "Optics and Photonics for Information Processing XVII",
    published: "2023-10-04",
    doi: "10.1117/12.2675446",
    url: "https://doi.org/10.1117/12.2675446",
  },
  {
    title: "Quanvolutional Neural Network Applied to MNIST",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Miguel Lopez-Montiel, Moisés Sánchez-Adame, Oscar Castillo",
    type: "Book chapter",
    venue: "Hybrid Intelligent Systems Based on Extensions of Fuzzy Logic, Neural Networks and Metaheuristics",
    published: "2023-06-13",
    doi: "10.1007/978-3-031-28999-6_4",
    url: "https://doi.org/10.1007/978-3-031-28999-6_4",
  },
  {
    title: "JetSeg: Efficient Real-Time Semantic Segmentation Model for Low-Power GPU-Embedded Systems",
    authors: "Miguel Lopez-Montiel, Daniel Alejandro Lopez, Oscar Montiel",
    type: "Preprint",
    venue: "arXiv",
    published: "2023-05-19",
    doi: "10.48550/arXiv.2305.11419",
    url: "https://arxiv.org/abs/2305.11419",
    caseStudyHref: "/research/jetseg/",
    repoUrl: "https://github.com/mmontielpz/jetseg",
  },
  {
    title: "Evaluation Method of Deep Learning-Based Embedded Systems for Traffic Sign Detection",
    authors: "Miguel Lopez-Montiel, Ulises Orozco-Rosas, Moisés Sánchez-Adame, Kenia Picos, Oscar Humberto Montiel Ross",
    type: "Peer-reviewed journal",
    venue: "IEEE Access",
    published: "2021-07-19",
    doi: "10.1109/ACCESS.2021.3097969",
    url: "https://doi.org/10.1109/ACCESS.2021.3097969",
  },
  {
    title: "Evaluation of Deep Learning Algorithms for Traffic Sign Detection to Implement on Embedded Systems",
    authors: "Miguel Lopez-Montiel, Ulises Orozco-Rosas, Moisés Sánchez-Adame, Kenia Picos, Oscar Montiel",
    type: "Book chapter",
    venue: "Recent Advances of Hybrid Intelligent Systems Based on Soft Computing",
    published: "2020-11-07",
    doi: "10.1007/978-3-030-58728-4_5",
    url: "https://doi.org/10.1007/978-3-030-58728-4_5",
    issueYear: 2021,
  },
  {
    title: "Algoritmo de procesamiento de imágenes para señales de tránsito",
    authors: "Miguel López Montiel, Yoshio Rubio, Moisés Sánchez-Adame, Ulises Orozco Rosas",
    type: "Journal article",
    venue: "Revista Aristas: Investigación Básica y Aplicada 7(14), 101–106",
    published: "2019",
    reference: "ISSN 2007-9478",
    url: "https://repositorio.cetys.mx/handle/60000/581",
  },
  {
    title: "Evaluation of algorithms for traffic sign detection",
    authors: "Miguel Lopez-Montiel, Yoshio Rubio, Moisés Sánchez, Ulises Orozco-Rosas",
    type: "Conference paper",
    venue: "Optics and Photonics for Information Processing XIII",
    published: "2019-09-06",
    doi: "10.1117/12.2529709",
    url: "https://doi.org/10.1117/12.2529709",
  },
];

export function publicationByDoi(doi: string): PublicationEntry {
  const publication = publications.find((record) => record.doi === doi);
  if (!publication) throw new Error(`Missing publication record for ${doi}`);
  return publication;
}

export const egenetPublication = publicationByDoi("10.1007/s42979-025-04634-6");
export const jetsegPublication = publicationByDoi("10.48550/arXiv.2305.11419");
export const peerReviewedHighlights = [
  {
    publication: egenetPublication,
    role: "First author",
    focus: "Hardware-aware traffic-sign classification on embedded GPUs.",
  },
  {
    publication: publicationByDoi("10.3390/mca30020024"),
    role: "Corresponding author",
    focus: "Multiclass Vision Transformer evaluation for industrial aluminum TIG weld defect detection.",
  },
  {
    publication: publicationByDoi("10.1109/ACCESS.2021.3097969"),
    role: "First author",
    focus: "Deep learning evaluation methodology for traffic-sign detection across embedded hardware platforms.",
  },
] as const;

export const priorityPublications = [
  egenetPublication,
  jetsegPublication,
  publicationByDoi("10.1109/ACCESS.2021.3097969"),
  publicationByDoi("10.3390/mca30020024"),
] as const;

export function publicationDateLabel(publication: PublicationEntry) {
  const [year, month, day] = publication.published.split("-");
  const date = month && day
    ? new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(publication.published))
    : year;
  return publication.issueYear ? `${date} online · ${publication.issueYear} issue` : date;
}
