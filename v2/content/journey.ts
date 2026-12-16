import { education, experience, githubProfile, historicalResearch, publicWorkshop, researchTalkPrograms, talksAndProceedings } from "./experience";
import { egenetPublication, jetsegPublication, publicationDateLabel, priorityPublications } from "./publications";

export type JourneyMilestone = {
  id: string;
  period: string;
  /** ISO date or year prefix, newest first. */
  order: string;
  title: string;
  context: string;
  description?: string;
  evidence: readonly { label: string; href: string }[];
  featured?: boolean;
  kind?: "role" | "education";
};

const roles = experience.map((entry): JourneyMilestone => ({
  id: entry.id,
  period: entry.period,
  order: entry.start,
  title: entry.role,
  context: entry.organization,
  description: entry.summary,
  evidence: entry.evidence,
  featured: entry.featured,
  kind: "role",
}));

const degrees = education.map((entry): JourneyMilestone => ({
  id: entry.id,
  period: entry.period,
  order: entry.sortDate,
  title: entry.degree,
  context: entry.institution,
  description: entry.description,
  evidence: entry.evidence,
  kind: "education",
}));

const proceedings = talksAndProceedings.map((entry): JourneyMilestone => ({
  id: entry.id,
  period: entry.period,
  order: entry.sortDate,
  title: entry.topic,
  context: `${entry.event} · ${entry.role}`,
  evidence: entry.evidence,
}));

const engineering: JourneyMilestone[] = [
  {
    id: "current-research",
    period: "Current interests",
    order: "9999",
    title: "Efficient vision and reliable AI agents",
    context: "Independent research and open-source development",
    description: "I’m exploring how neural networks can run within tighter hardware budgets and how coding-agent changes can be made easier to evaluate and review.",
    evidence: [{ label: "Research interests", href: `${githubProfile.href}#research-interests` }, { label: "KUWAKEN case study", href: "/work/kuwaken/" }],
    featured: true,
  },
  {
    id: "egenet-research",
    period: publicationDateLabel(egenetPublication),
    order: egenetPublication.published,
    title: "EGENet traffic-sign classification",
    context: `${egenetPublication.venue} · ${egenetPublication.type}`,
    description: "First author of collaborative research on traffic-sign classification for embedded GPUs. The study reports classification accuracy and model inference throughput in separate experiments.",
    evidence: [{ label: "EGENet case study", href: "/research/egenet/" }, { label: "Journal article", href: egenetPublication.url }],
    featured: true,
  },
  {
    id: "jetseg-research",
    period: publicationDateLabel(jetsegPublication),
    order: jetsegPublication.published,
    title: "JetSeg embedded semantic segmentation",
    context: "IPN · arXiv preprint",
    description: "Contributed to the PyTorch implementation and evaluation of road-scene segmentation on embedded GPUs, a perception task relevant to autonomous systems.",
    evidence: [{ label: "JetSeg case study", href: "/research/jetseg/" }, { label: "arXiv preprint", href: jetsegPublication.url }],
    featured: true,
  },
  ...priorityPublications.slice(2).map((publication): JourneyMilestone => ({
    id: `publication-${(publication.doi ?? publication.url).split("/").at(-1)}`,
    period: publicationDateLabel(publication),
    order: publication.published,
    title: publication.title,
    context: `${publication.venue} · ${publication.type}`,
    evidence: [{ label: "Journal article", href: publication.url }],
  })),
  {
    id: "autonomous-perception",
    period: "2018 · CONATIC 8.0 materials",
    order: "2018",
    title: historicalResearch.title,
    description: historicalResearch.summary,
    context: "CITEDI-IPN · Team research and outreach",
    evidence: historicalResearch.evidence,
  },
  {
    id: publicWorkshop.id,
    period: publicWorkshop.period,
    order: publicWorkshop.sortDate,
    title: publicWorkshop.topic,
    context: `${publicWorkshop.event} · ${publicWorkshop.role}`,
    description: publicWorkshop.description,
    evidence: publicWorkshop.evidence,
  },
  ...researchTalkPrograms.map((entry) => ({ ...entry, order: entry.sortDate })),
];

export const journey = [...engineering, ...roles, ...degrees, ...proceedings].sort((a, b) => b.order.localeCompare(a.order));
