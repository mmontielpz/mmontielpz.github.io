interface ServiceEntry {
  title: string;
  problem: string;
  deliverables: string[];
  supportingProjects: { label: string; href: string }[];
}

export const services: readonly ServiceEntry[] = [
  {
    title: "Research / R&D",
    problem: "Your team has a research question or model idea and needs experiments to determine whether it merits further investment.",
    deliverables: [
      "Research brief with prior work, hypotheses, and baseline comparisons",
      "Research prototype, reproducible experiment scripts, and a report on findings and limitations",
    ],
    supportingProjects: [
      { label: "EGENet (peer-reviewed research)", href: "/research/egenet/" },
      { label: "TAKO (experimental research tooling)", href: "/work/tako/" },
    ],
  },
  {
    title: "Advise / Audit",
    problem: "Your team needs to choose an architecture or understand where an existing AI system is hard to evaluate or maintain.",
    deliverables: [
      "Architecture and evaluation review with prioritized findings",
      "Decision record with build-versus-buy trade-offs and recommended next steps",
    ],
    supportingProjects: [
      { label: "KUWAKEN (experimental workflow checks)", href: "/work/kuwaken/" },
      { label: "Coding-agent evaluation workshop", href: "/writing/ai-coding-agents-token-optimization/" },
    ],
  },
  {
    title: "Validate / De-Risk",
    problem: "Your team needs to know whether a model meets quality, latency, or memory targets on specific Edge AI hardware before committing to a build.",
    deliverables: [
      "Benchmark protocol, acceptance thresholds, and repeatable evaluation scripts",
      "Results on agreed hardware, failure cases, and a recommendation on whether to proceed",
    ],
    supportingProjects: [
      { label: "EGENet (paper-reported embedded benchmarks)", href: "/research/egenet/" },
      { label: "JetSeg (embedded segmentation preprint)", href: "/research/jetseg/" },
    ],
  },
  {
    title: "Build / Engineer",
    problem: "Your team has a defined use case or promising baseline and needs a working implementation it can test and maintain.",
    deliverables: [
      "Scoped implementation covering agreed training, evaluation, or inference stages",
      "Verification tests, run instructions, and a documented handoff",
    ],
    supportingProjects: [
      { label: "MLE Fundamentals Lab (reproducible ML workflows)", href: "/work/mle-fundamentals-lab/" },
      { label: "KUWAKEN (open-source Python CLI alpha)", href: "/work/kuwaken/" },
    ],
  },
];
