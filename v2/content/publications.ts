export type PublicationType =
  | "Peer-reviewed journal"
  | "Conference paper"
  | "Book chapter"
  | "Preprint";

export interface PublicationEntry {
  year: number;
  type: PublicationType;
  title: string;
  authors: string;
  venue: string;
  doi?: string;
  url: string;
  caseStudyHref?: string;
  repoUrl?: string;
  featured?: boolean;
}

/**
 * Verified against ORCID (https://orcid.org/0000-0001-5367-9801) and OpenAlex.
 * Exact titles, author order, publication years, venues, and DOIs preserved.
 */
export const publications: readonly PublicationEntry[] = [
  {
    year: 2026,
    type: "Peer-reviewed journal",
    title: "Gaussian continuous-variable quantum neural networks for MedMNIST classification",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Oscar Castillo, Miguel Angel Lopez-Montiel",
    venue: "Physica Scripta",
    doi: "10.1088/1402-4896/ae7bd1",
    url: "https://doi.org/10.1088/1402-4896/ae7bd1",
    featured: true,
  },
  {
    year: 2026,
    type: "Conference paper",
    title: "Hybrid continuous-variable photonic QNNs for medical imaging under realistic Gaussian and readout constraints",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Miguel Angel Lopez-Montiel, Oscar Castillo",
    venue: "SPIE Photonics for Quantum (PfQ)",
    doi: "10.1117/12.3111931",
    url: "https://doi.org/10.1117/12.3111931",
  },
  {
    year: 2026,
    type: "Preprint",
    title: "LiteSpineNet Integrates Quantum Computing for Spinal Fracture Diagnosis",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Oscar Castillo, Miguel Angel Lopez-Montiel",
    venue: "Preprints.org",
    doi: "10.20944/preprints202603.2213.v1",
    url: "https://doi.org/10.20944/preprints202603.2213.v1",
  },
  {
    year: 2025,
    type: "Peer-reviewed journal",
    title: "Traffic Sign Classification Using Real-Time GPU-Embedded Systems",
    authors: "Miguel Angel Lopez-Montiel, Ulises Orozco-Rosas, Moisés Sánchez-Adame, Oscar Montiel, Kenia Picos, Juan J. Tapia",
    venue: "SN Computer Science (Springer Nature)",
    doi: "10.1007/s42979-025-04634-6",
    url: "https://doi.org/10.1007/s42979-025-04634-6",
    caseStudyHref: "/research/egenet/",
    repoUrl: "https://github.com/mmontielpz/egenet",
    featured: true,
  },
  {
    year: 2025,
    type: "Peer-reviewed journal",
    title: "Multiclass Evaluation of Vision Transformers for Industrial Welding Defect Detection",
    authors: "Antonio Contreras Ortiz, Ricardo Rioda Santiago, Daniel E. Hernandez, Miguel Angel Lopez-Montiel",
    venue: "Mathematical and Computational Applications",
    doi: "10.3390/mca30020024",
    url: "https://doi.org/10.3390/mca30020024",
    featured: true,
  },
  {
    year: 2025,
    type: "Conference paper",
    title: "Data Extraction Techniques in Social Media to Detect Public Opinion on Forced Migration: A Systematic Literature Review",
    authors: "Katherynne Plessmann, Margarita Ramírez Ramírez, Josué Miguel Flores-Parra, Miguel Angel Lopez-Montiel",
    venue: "IEEE TEMSCON LATAM",
    doi: "10.1109/TEMSCONLATAM65810.2025.11238838",
    url: "https://doi.org/10.1109/TEMSCONLATAM65810.2025.11238838",
  },
  {
    year: 2025,
    type: "Conference paper",
    title: "Embedded vision transformers for industrial welding defect detection",
    authors: "Ricardo Rioda Santiago, Antonio Contreras Ortiz, Miguel Angel Lopez-Montiel, Victor Hugo Diaz-Ramirez",
    venue: "SPIE Optics and Photonics for Information Processing",
    doi: "10.1117/12.3063965",
    url: "https://doi.org/10.1117/12.3063965",
  },
  {
    year: 2025,
    type: "Conference paper",
    title: "Multiview hybrid 2D-3D CNN with transformer-based feature fusion for spine lesion classification in MR",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Miguel Angel Lopez-Montiel, Oscar Castillo",
    venue: "SPIE Optics and Photonics for Information Processing",
    doi: "10.1117/12.3064112",
    url: "https://doi.org/10.1117/12.3064112",
  },
  {
    year: 2025,
    type: "Book chapter",
    title: "A Comparative Analysis of Convolutional Neural Networks for Skin Cancer Classification",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Miguel Angel Lopez-Montiel, Oscar Castillo",
    venue: "Studies in Computational Intelligence (Springer)",
    doi: "10.1007/978-3-031-88279-1_1",
    url: "https://doi.org/10.1007/978-3-031-88279-1_1",
  },
  {
    year: 2025,
    type: "Book chapter",
    title: "Benchmarking ML, DL, and Transformer Models for Document Classification",
    authors: "Ricardo Rioda Santiago, Antonio Contreras Ortiz, Claudia Tona, Miguel Angel Lopez-Montiel",
    venue: "Studies in Computational Intelligence (Springer)",
    doi: "10.1007/978-3-031-85614-3_18",
    url: "https://doi.org/10.1007/978-3-031-85614-3_18",
  },
  {
    year: 2024,
    type: "Conference paper",
    title: "Weight adjustment of the quantum layer in a hybrid model for skin cancer image classification",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Miguel Angel Lopez-Montiel, Oscar Castillo",
    venue: "SPIE Optics and Photonics for Information Processing XVIII",
    doi: "10.1117/12.3027860",
    url: "https://doi.org/10.1117/12.3027860",
  },
  {
    year: 2024,
    type: "Book chapter",
    title: "Computer Aided Diagnosis for COVID-19 with Quantum Computing and Transfer Learning",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Miguel Angel Lopez-Montiel, Oscar Castillo",
    venue: "Studies in Computational Intelligence (Springer)",
    doi: "10.1007/978-3-031-55684-5_6",
    url: "https://doi.org/10.1007/978-3-031-55684-5_6",
  },
  {
    year: 2023,
    type: "Preprint",
    title: "JetSeg: Efficient Real-Time Semantic Segmentation Model for Low-Power GPU-Embedded Systems",
    authors: "Miguel Angel Lopez-Montiel, Daniel Alejandro Lopez, Oscar Montiel",
    venue: "arXiv",
    doi: "10.48550/arXiv.2305.11419",
    url: "https://arxiv.org/abs/2305.11419",
    caseStudyHref: "/research/jetseg/",
    repoUrl: "https://github.com/mmontielpz/jetseg",
    featured: true,
  },
  {
    year: 2023,
    type: "Conference paper",
    title: "Quantum computing meets skin cancer diagnosis",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Miguel Angel Lopez-Montiel, Oscar Castillo",
    venue: "SPIE Optics and Photonics for Information Processing XVII",
    doi: "10.1117/12.2675446",
    url: "https://doi.org/10.1117/12.2675446",
  },
  {
    year: 2023,
    type: "Book chapter",
    title: "Quanvolutional Neural Network Applied to MNIST",
    authors: "Daniel Alejandro Lopez, Oscar Montiel, Miguel Angel Lopez-Montiel, Moisés Sánchez-Adame, Oscar Castillo",
    venue: "Studies in Computational Intelligence (Springer)",
    doi: "10.1007/978-3-031-28999-6_4",
    url: "https://doi.org/10.1007/978-3-031-28999-6_4",
  },
  {
    year: 2021,
    type: "Peer-reviewed journal",
    title: "Evaluation Method of Deep Learning-Based Embedded Systems for Traffic Sign Detection",
    authors: "Miguel Angel Lopez-Montiel, Ulises Orozco-Rosas, Moisés Sánchez-Adame, Kenia Picos, Oscar Montiel",
    venue: "IEEE Access",
    doi: "10.1109/ACCESS.2021.3097969",
    url: "https://doi.org/10.1109/ACCESS.2021.3097969",
    featured: true,
  },
  {
    year: 2021,
    type: "Book chapter",
    title: "Evaluation of Deep Learning Algorithms for Traffic Sign Detection to Implement on Embedded Systems",
    authors: "Miguel Angel Lopez-Montiel, Ulises Orozco-Rosas, Moisés Sánchez-Adame, Kenia Picos, Oscar Montiel",
    venue: "Studies in Computational Intelligence (Springer)",
    doi: "10.1007/978-3-030-58728-4_5",
    url: "https://doi.org/10.1007/978-3-030-58728-4_5",
  },
  {
    year: 2019,
    type: "Conference paper",
    title: "Evaluation of algorithms for traffic sign detection",
    authors: "Miguel Angel Lopez-Montiel, Yoshio Rubio, Moisés Sánchez-Adame, Ulises Orozco-Rosas",
    venue: "SPIE Optics and Photonics for Information Processing XIII",
    doi: "10.1117/12.2529709",
    url: "https://doi.org/10.1117/12.2529709",
  },
];
