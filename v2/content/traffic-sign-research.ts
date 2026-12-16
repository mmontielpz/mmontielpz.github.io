export const trafficSignResearch = {
  path: "/research/traffic-sign-detection/",
  name: "Efficient Deep Learning for Traffic Sign Detection",
  subtitle: "Hardware-aware computer vision for autonomous systems: measuring what neural networks cost on the devices that have to run them.",
  meta: "Doctoral Research · CITEDI-IPN · 2020–2023",
  tagline: "Doctoral research on resource-efficient neural networks and embedded visual perception, from detector benchmarking to traffic-sign classification.",
  technologies: ["Deep Learning", "Computer Vision", "Embedded AI", "CNNs"],
  tinyLisa: "https://www.kaggle.com/datasets/mmontiel/tiny-lisa-traffic-sign-detection-dataset",
  lisac: "https://www.kaggle.com/datasets/mmontiel/lisac-traffic-sign-classification-dataset",
} as const;

export const researchScopes = [
  { title: "Detection", question: "Where is each sign in the road image, and what group is it?", work: "Benchmarks of SSD and Faster R-CNN detectors, 2020–2021", href: "#benchmarking", link: "Detector benchmarking" },
  { title: "Classification", question: "Which sign does this cropped image show?", work: "EGENet, developed in the doctorate and published later", href: "/research/egenet/", link: "EGENet project" },
  { title: "Semantic segmentation", question: "Which class does every pixel of a road scene belong to?", work: "JetSeg, a separate preprint from 2023", href: "/research/jetseg/", link: "JetSeg project" },
] as const;

export const evaluationDiagram = {
  title: "Hardware-aware detection evaluation",
  description: "Four sequential stages: select a balanced dataset, choose the hardware, compare detector and backbone models, then test whether the embedded application is feasible.",
  caption: "Summary of the four-stage method in the 2021 IEEE Access article. A research evaluation, not a deployed driving system.",
  stages: [
    { title: "Data", detail: "Tiny LISA subset", icon: "camera" },
    { title: "Hardware", detail: "CPU, GPU, TPU", icon: "compute" },
    { title: "Models", detail: "SSD with FPN", icon: "vision" },
    { title: "Feasibility", detail: "Jetson resources", icon: "review" },
  ],
} as const;

// IEEE Access 2021, Table 4 and Figure 14 (mAP at IoU 0.5), Table 7 (latency), Table 8 (memory, power).
export const detectorResults = {
  columns: ["SSD · MobileNet v1 FPN", "SSD · ResNet50 v1 FPN"],
  rows: [
    { label: "mAP at IoU 0.5, RTX 2060 SUPER", values: ["88.31%", "87.30%"] },
    { label: "Inference latency, RTX 2060 SUPER", values: ["70.63 ms", "86.56 ms"] },
    { label: "Power, RTX 2060 SUPER", values: ["48.57 W", "50.8 W"] },
    { label: "Power, Jetson AGX Xavier", values: ["2.38 W", "2.44 W"] },
    { label: "Memory, RTX 2060 SUPER", values: ["5 GB", "5 GB"] },
    { label: "Memory, Jetson AGX Xavier", values: ["9 GB", "10 GB"] },
  ],
} as const;

export const researchTimeline = [
  { date: "2020", title: "From robotics integration to efficiency", detail: "Doctoral research began after the autoNOMO perception work, with a narrower question: how much model can an embedded device afford?", scope: "Doctoral research" },
  { date: "2020–2021", title: "Detectors and hardware, measured", detail: "A Springer chapter and an IEEE Access article compared detector and backbone choices across hardware.", scope: "Collaborative studies", links: [{ href: "#publications", label: "Publications" }] },
  { date: "January 2022", title: "Predoctoral examination", detail: "Presented detector experiments and proposed further model search and optimization. Proposals are not reported here as results.", scope: "Doctoral milestone" },
  { date: "2022–2023", title: "Efficient architecture design", detail: "Developed EGENet, a compact classifier for embedded GPUs. JetSeg followed as a separate segmentation study.", scope: "Doctoral research · Related study", links: [{ href: "/research/egenet/", label: "EGENet" }, { href: "/research/jetseg/", label: "JetSeg" }] },
  { date: "July 24, 2023", title: "Doctoral examination", detail: "Doctorate in Digital Systems, CITEDI-IPN.", scope: "Doctoral milestone" },
  { date: "2025–2026", title: "EGENet journal publication", detail: "Accepted and published online in December 2025, in the 2026 issue of SN Computer Science, after the doctorate.", scope: "Later publication", links: [{ href: "https://doi.org/10.1007/s42979-025-04634-6", label: "Journal article" }] },
] as const;

export const researchContributions = [
  { title: "Benchmarking method", icon: "review", detail: "Detector and hardware trade-offs measured together: predictive quality, training time, latency, memory, and energy." },
  { title: "Efficient architecture", icon: "compute", detail: "A compact convolutional classifier, EGENet, for resource-constrained traffic-sign perception." },
  { title: "Segmentation study", icon: "vision", detail: "JetSeg, a separate first-author preprint with its implementation and coauthors." },
] as const;

// Evidence: IEEE Access 2021 (TensorFlow, TPU, Jetson), EGENet article (Python, PyTorch), JetSeg preprint (PyTorch, JetPack).
export const researchTechnologies = [
  { name: "NVIDIA Jetson", detail: "Embedded testing on Nano and AGX Xavier", icon: "compute" },
  { name: "TensorFlow", detail: "Object Detection API for the detector study", icon: "vision", brand: "/brands/tensorflow.svg" },
  { name: "PyTorch", detail: "EGENet and JetSeg implementation", icon: "simulation" },
  { name: "Python", detail: "Research code and experiments", icon: "review", brand: "/brands/python.svg" },
  { name: "Cloud TPU", detail: "Detector training, compared with CPU and GPU", icon: "controller" },
  { name: "Linux", detail: "JetPack environment on the Jetson devices", icon: "coordination", brand: "/brands/tux.svg" },
] as const;

export const researchArchitectures = ["SSD", "Faster R-CNN", "FPN", "MobileNet", "ResNet"] as const;

export const researchEvents = [
  { date: "December 2, 2021", dateTime: "2021-12-02", type: "Talk", title: "Intelligent algorithms for autonomous vehicles", detail: "CITEDI-IPN Ciencia Abierta, listed in the archived event program.", href: "https://web.archive.org/web/20250714153247/https://citedi.mx/ciencia_abierta_computacion/files/Ciencia%20abierta_poster_Citedi_QR.pdf#page=2" },
  { date: "January 2022", dateTime: "2022-01", type: "Examination", title: "Predoctoral examination on traffic-sign detection", detail: "CITEDI-IPN." },
  { date: "May 17, 2023", dateTime: "2023-05-17", type: "Talk", title: "AI behind autonomous vehicle technology", detail: "CITEDI-IPN spring seminar, listed in the program." },
  { date: "July 24, 2023", dateTime: "2023-07-24", type: "Examination", title: "Doctoral examination", detail: "Doctorate in Digital Systems, CITEDI-IPN." },
] as const;

// Sizes and licenses as listed on Kaggle, checked 2026-12-15.
export const researchDatasets = [
  {
    name: "Tiny LISA",
    task: "Detection",
    href: trafficSignResearch.tinyLisa,
    detail: "900 annotated images in nine sign classes, a subset of the LISA database prepared for the IEEE Access study.",
    license: "Not specified",
  },
  {
    name: "LISAC",
    task: "Classification",
    href: trafficSignResearch.lisac,
    detail: "Classification adaptation of LISA, used to evaluate EGENet.",
    license: "CC BY-SA 4.0",
  },
] as const;

export const researchPublicationDois = [
  "10.1109/ACCESS.2021.3097969",
  "10.1007/978-3-030-58728-4_5",
  "10.48550/arXiv.2305.11419",
  "10.1007/s42979-025-04634-6",
] as const;
