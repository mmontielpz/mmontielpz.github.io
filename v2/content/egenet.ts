import type { ResearchCaseStudy } from "./research-case-study";
import { egenetPublication } from "./publications";

// Presentation curated from .ai/evidence/research/EGENET.md, RESEARCH-EGENET-013.
// No local manuscript/source inputs are published. Figures are native explanations.
export const egenet: ResearchCaseStudy = {
  title: "EGENet",
  subtitle: "Efficient GPU-Embedded Network for Traffic-Sign Classification",
  summary: "Research into classification quality and inference speed under embedded GPU constraints, from model design to workstation and Jetson evaluation.",
  year: "2026 · SN Computer Science",
  tags: ["Research", "Computer Vision", "Embedded AI"],
  artifacts: [
    { type: "PAPER", label: "View Publication", url: egenetPublication.url, status: "VERIFIED_PUBLIC", relationship: "PRIMARY" },
    { type: "REPOSITORY", label: "View Code", url: "https://github.com/mmontielpz/egenet", status: "VERIFIED_PUBLIC", relationship: "COMPANION" },
    { type: "DATASET", label: "View LISAC Dataset", url: "https://www.kaggle.com/datasets/mmontiel/lisac-traffic-sign-classification-dataset", status: "VERIFIED_PUBLIC", relationship: "COMPANION" },
  ],
  problemHeading: "Classification within a compute budget",
  problem: "How can traffic-sign classification maintain strong prediction quality while meeting real-time inference requirements on resource-constrained embedded GPUs? The research evaluates both classification accuracy and model inference speed. It does not evaluate a complete driving system.",
  segmentationConcept: false,
  contribution: "EGENet uses Efficient Blocks (EBlocks) and asymmetric depth dilated separable convolution (ADDSC). The architecture is designed to limit computation while extracting features for classification. The Medium variant accepts a 224 × 224 RGB image and produces a traffic-sign class prediction.",
  architecture: [
    { name: "Input", detail: "224 × 224 RGB image · Medium" },
    { name: "EGENet", detail: "Feature extraction through EBlocks", parts: ["EBlock", "ADDSC"] },
    { name: "Classifier", detail: "Average pooling + fully connected layer" },
    { name: "Classification", detail: "Traffic-sign class prediction" },
  ],
  trainingObjective: { name: "Class-balanced focal loss", detail: "Reported training objective · outside the inference path" },
  diagramCaption: "Website-native explanation of the Medium architecture, based on manuscript Figure 3. Simplified relationships, not the original research figure or an experimental output. EBlocks are nonresidual; later stages include convolution and pooling before classification.",
  approachDetail: {
    title: "Inside EGENet: how ADDSC changes the convolution",
    nodes: [
      { name: "Asymmetric operations", detail: "Sequential 1 × k and k × 1 depthwise operations" },
      { name: "Dilation", detail: "Extends the receptive field without adding kernel weights solely for dilation" },
      { name: "Feature extraction", detail: "ADDSC is used within the proposed block design" },
    ],
    caption: "Conceptual explanation derived from manuscript Figures 1–2. These are design relationships, not a measured sequence of performance improvements or a reproduction of the publication figure.",
  },
  components: [
    { name: "ADDSC", detail: "Adds dilation to asymmetric depthwise separable convolution to extend the receptive field." },
    { name: "EBlock", detail: "Nonresidual feature-extraction block used in the proposed network." },
    { name: "Variants", detail: "Tiny, Small, Medium and Large use different input sizes and model configurations. Results below refer to Medium." },
  ],
  role: "I am the first author of the paper. My account of the work is that I carried out the primary technical and research contribution.",
  roleBoundary: "First authorship is documented by the publication. Broad technical ownership is owner-confirmed and self-reported; the paper describes collective work without assigning each technical task to an individual. This does not establish sole invention, implementation or experimental responsibility.",
  context: [
    { label: "Dataset", value: "GTSRB · traffic-sign classification; LISAC · classification adaptation of LISA" },
    { label: "Reported input", value: "EGENet Medium · 224 × 224 RGB" },
    { label: "Implementation", value: "Python / PyTorch" },
    { label: "Environment", value: "Workstation: Python 3.8 / PyTorch 1.11.0; Docker workflow reported" },
  ],
  hardware: [
    { name: "NVIDIA RTX 2080", context: "Workstation" },
    { name: "Jetson AGX Xavier", context: "Embedded GPU" },
    { name: "Jetson Nano", context: "Smaller embedded device" },
  ],
  methodology: "The manuscript reports training with batch size 32, Adam and class-balanced focal loss, then transferring the trained model to Jetson devices for inference. Classification results and hardware throughput come from separate evaluation contexts; they are not one measured accuracy–speed operating point.",
  resultHeading: "Reported results",
  resultQualifier: "Paper-reported",
  resultContext: "EGENet Medium · 224 × 224 input. Values reported in the supplied research manuscript: test accuracy in Table 7; model-inference FPS in Table 8.",
  results: [
    { value: "99.26%", label: "GTSRB test accuracy · all classes" },
    { value: "253 FPS", label: "Jetson AGX Xavier · model inference" },
    { value: "90 FPS", label: "Jetson Nano · model inference" },
  ],
  disclosure: "These benchmarks were not independently reproduced for Website V2. Exact inference batch size, warm-up procedure, precision mode and Jetson power/operating mode are unresolved. The supplied author manuscript is not confirmed identical to the publisher’s typeset version. Throughput describes model inference, not an end-to-end driving pipeline.",
  secondaryResult: "The published journal abstract reports 99.58% for GTSRB and 98.18% for LISAC. The supplied manuscript reports 97.39% all-class LISAC test accuracy in Table 7. Its separate GTSRB comparison table reports 99.58%, while validation reports 99.57%. The 99.26% headline here is the manuscript’s all-class GTSRB test result. Cross-paper comparisons use different conditions and include estimated FPS, so they do not establish blanket superiority.",
  limitations: [
    "Class imbalance and limited minority-class samples constrain interpretation; LISAC crop resolution and image quality vary.",
    "Embedded evaluation is limited to NVIDIA Jetson platforms. Real-world driving was not evaluated.",
    "Energy consumption was not evaluated, and long-term deployment stability is not established.",
    "Historical run manifests and checkpoints are absent from inspected artifacts. Public code does not establish complete reproducibility.",
    "Reported split counts and early-stopping descriptions are internally inconsistent. Parameter counts differ between manuscript tables, so no definitive parameter headline is presented.",
  ],
  stages: [
    { name: "Research", detail: "Architecture and evaluation methodology for efficient classification" },
    { name: "Apply", detail: "Model-design decisions tested against embedded GPU constraints" },
    { name: "Build", detail: "Public implementation and reported workstation / Jetson evaluation" },
  ],
  workflow: {
    title: "From training to embedded inference",
    nodes: [
      { name: "GTSRB / LISAC", detail: "Prepared classification datasets" },
      { name: "RTX 2080 workstation", detail: "Desktop research environment" },
      { name: "EGENet training", detail: "PyTorch training workflow" },
      { name: "Trained model", detail: "Transfer model for inference" },
      { name: "Jetson deployment", detail: "Reported Docker / PyTorch device workflow" },
      { name: "Classification inference", detail: "Predict traffic-sign classes on embedded hardware" },
    ],
    caption: "Website-native explanation derived from manuscript Figure 5. Describes the reported research workflow, not production infrastructure, vehicle deployment or newly reproduced execution.",
  },
  relevance: "This work connects model design to embedded inference constraints. The reported device evaluation demonstrates research-level embedded inference, not real-world autonomous-driving deployment. Production adoption, measured safety improvement, energy savings and business outcomes are not established.",
  evidenceSummary: "The published paper record, companion code and LISAC dataset provide routes into the research. Quantitative context above comes from the supplied author manuscript; code availability does not establish full reproducibility. Original research figures remain unpublished here pending reuse review.",
  exploration: [],
};
