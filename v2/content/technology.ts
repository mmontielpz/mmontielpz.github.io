import type { MarkName } from "../components/TechnologyMark";

export const technologyMarks: Partial<Record<string, MarkName>> = {
  Python: "python",
  PyTorch: "pytorch",
  NumPy: "numpy",
  Git: "git",
  "GitHub Actions": "githubactions",
  Docker: "docker",
  "GitHub Copilot": "copilot",
};

export const technicalStack = [
  {
    title: "Machine Learning & Computer Vision",
    context: "Research and teaching",
    technologies: ["Python", "PyTorch", "NumPy"],
    evidence: [{ label: "EGENet", href: "/research/egenet/" }, { label: "MLE Fundamentals Lab", href: "/work/mle-fundamentals-lab/" }],
  },
  {
    title: "Generative & Agentic AI",
    context: "Independent development and evaluation",
    technologies: ["GitHub Copilot"],
    evidence: [{ label: "AICA005 workshop", href: "/writing/ai-coding-agents-token-optimization/" }, { label: "KUWAKEN", href: "/work/kuwaken/" }],
  },
  {
    title: "Engineering & Infrastructure",
    context: "Open-source engineering",
    technologies: ["Git", "GitHub Actions", "Linux"],
    evidence: [{ label: "KUWAKEN verification", href: "/work/kuwaken/" }, { label: "JACK’s Linux validation", href: "/work/jack/" }],
  },
  {
    title: "Efficient Computing & Edge AI",
    context: "Embedded research",
    technologies: ["Docker", "CUDA"],
    evidence: [{ label: "JetSeg timing code", href: "/research/jetseg/#evaluation-heading" }, { label: "EGENet’s reported Docker workflow", href: "/research/egenet/#evaluation-heading" }],
  },
] as const;
