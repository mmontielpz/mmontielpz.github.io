import type { ResearchCaseStudy } from "./research-case-study";

// Curated from .ai/evidence/research/JETSEG.md, closure RESEARCH-JETSEG-006.
// This is presentation data, not a second evidence bank. Update only from reviewed evidence.
export const jetseg: ResearchCaseStudy = {
  title: "JetSeg",
  subtitle: "Efficient Real-Time Semantic Segmentation for Low-Power GPU-Embedded Systems",
  summary: "A segmentation architecture designed around embedded GPU constraints, with CamVid experiments and a public PyTorch implementation.",
  year: "2023 · Research preprint",
  tags: ["Research", "Edge AI", "Computer Vision", "Embedded Systems"],
  artifacts: [
    { type: "PAPER", label: "View Paper", url: "https://arxiv.org/pdf/2305.11419", status: "VERIFIED_PUBLIC", relationship: "PRIMARY" },
    { type: "REPOSITORY", label: "View Code", url: "https://github.com/mmontielpz/jetseg", status: "VERIFIED_PUBLIC", relationship: "COMPANION" },
  ],
  problem: "Semantic segmentation assigns a class to each image pixel. On an embedded GPU, compute and memory limits can make it difficult to produce those predictions fast enough for real-time use.",
  contribution: "The preprint proposes an efficiency-oriented encoder–decoder model. JetNet extracts image features; a RegSeg-derived decoder combines them into pixel predictions. The design introduces named convolution, block and loss components rather than relying on model compression.",
  architecture: [
    { name: "Image", detail: "Spatial input" },
    { name: "JetNet", detail: "Feature encoder", parts: ["JetBlock", "JetConv"] },
    { name: "RegSeg-derived decoder", detail: "Feature fusion + classification" },
    { name: "Segmentation", detail: "Resize to input shape" },
  ],
  // Original preprint figures excluded pending publication-figure reuse approval; see https://arxiv.org/pdf/2305.11419
  researchFigures: [],
  diagramCaption: "Conceptual inference flow. JetNet contains JetBlocks and JetConv operations; JetLoss is used during training, outside this inference path. Simplified from the preprint and public code.",
  components: [
    { name: "JetConv", detail: "Combines asymmetric, dilated depthwise and conventional convolution operations." },
    { name: "JetBlock", detail: "Groups convolution, attention and residual processing within the encoder." },
    { name: "JetLoss", detail: "Training objective combining precision, recall and background-IoU terms." },
  ],
  role: "I contributed the core technical development, implementation, experimentation and analysis. The preprint credits me and collaborators with idea and project development.",
  roleBoundary: "Technical role is owner-confirmed. The paper corroborates collective project development, and repository history links my account to the code publication. This does not establish sole ownership. I did not write the manuscript or perform its final review.",
  context: [
    { label: "Dataset", value: "CamVid road scenes" },
    { label: "Reported input", value: "512 × 512" },
    { label: "Implementation", value: "Python / PyTorch" },
    { label: "Hardware", value: "TITAN RTX · Jetson AGX Xavier · Jetson Nano" },
  ],
  hardware: [
    { name: "NVIDIA TITAN RTX", context: "Workstation" },
    { name: "Jetson AGX Xavier", context: "Embedded GPU" },
    { name: "Jetson Nano", context: "Smaller embedded device" },
  ],
  methodology: "The preprint reports training from scratch for 15 epochs, without pretraining, data augmentation or model compression. It describes workstation and embedded evaluation. Repository code includes model-forward CUDA timing; an exact link to the original reported runs is not established.",
  results: [
    { value: "1.125 G", label: "FLOPs · reported input 512 × 512" },
    { value: "158 FPS", label: "TITAN RTX · Results section" },
    { value: "39.9 FPS", label: "Jetson AGX · Results section" },
  ],
  disclosure: "These historical experiments have not been independently reproduced. The same manuscript’s Discussion reports 148 FPS on TITAN RTX and 39.1 FPS on Jetson AGX. The cause is unknown. Historical logs and checkpoints are no longer available, and final numerical segmentation quality is not established. Throughput alone does not establish prediction quality or production readiness.",
  secondaryResult: "The arXiv abstract reports up to 2× faster inference and 46.7 million fewer parameters in its model comparisons. These are comparative claims from the preprint under its experimental conditions.",
  stages: [
    { name: "Research", detail: "Architecture and experimentation" },
    { name: "Apply", detail: "Embedded GPU constraints" },
    { name: "Build", detail: "Public PyTorch implementation" },
  ],
  relevance: "Efficient perception under constrained compute is relevant to edge and embedded intelligent systems. This work connects architecture choices to hardware limits. It does not establish production deployment, commercial adoption, energy savings or measured business outcomes.",
  exploration: ["Reproducibility", "Modern Edge AI", "TinyML", "Physical AI perception"],
};
