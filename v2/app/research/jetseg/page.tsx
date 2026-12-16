import Link from "next/link";
import { pageMetadata } from "../../metadata";
import ResearchCaseStudy from "../../../components/ResearchCaseStudy";
import { jetseg } from "../../../content/jetseg";

export const metadata = pageMetadata({
  title: "JetSeg — Embedded GPU Segmentation",
  description: "JetSeg research by Miguel López-Montiel and collaborators: efficient semantic segmentation, embedded GPU evaluation and a public PyTorch implementation.",
  path: "/research/jetseg/",
  type: "article",
});

export default function Page() {
  return <><ResearchCaseStudy study={jetseg} />
    <p className="page-intro">JetSeg is a related segmentation study from the period of the <Link href="/research/traffic-sign-detection/">doctoral research on efficient traffic-sign detection</Link>.</p>
  </>;
}
