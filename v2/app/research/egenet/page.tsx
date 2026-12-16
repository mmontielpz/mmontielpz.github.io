import Link from "next/link";
import { pageMetadata } from "../../metadata";
import ResearchCaseStudy from "../../../components/ResearchCaseStudy";
import { ImplementationIdentity, PublicationIdentity, ExperimentalSetupHeading, ResearchRecord, TrafficSignDomain, ArchitectureVisual, ADDSCVisual, ThroughputVisual, PipelineVisual, EvidenceVisual } from "../../../components/egenet/ResearchVisuals";
import { egenet } from "../../../content/egenet";

export const metadata = pageMetadata({
  title: "EGENet — Embedded Traffic-Sign Classification",
  description: "EGENet research by Miguel López-Montiel and collaborators: efficient traffic-sign classification, workstation and Jetson evaluation, and public implementation evidence.",
  path: "/research/egenet/",
  type: "article",
});

export default function Page() {
  return <><ResearchCaseStudy study={egenet} visuals={{
    publication: <PublicationIdentity />,
    implementation: <ImplementationIdentity />,
    experimentalSetupHeading: <ExperimentalSetupHeading />,
    measurementNoteLabel: "Measurement note",
    researchRecord: <ResearchRecord />,
    domain: <TrafficSignDomain />,
    architecture: <ArchitectureVisual />,
    approachDetail: <ADDSCVisual />,
    throughput: <ThroughputVisual />,
    pipeline: <PipelineVisual />,
    evidence: <EvidenceVisual />,
  }} />
    <p className="page-intro">EGENet originated in the <Link href="/research/traffic-sign-detection/">doctoral research on efficient traffic-sign detection</Link>; the journal article followed in December 2025.</p>
  </>;
}
