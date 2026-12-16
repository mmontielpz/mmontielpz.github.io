import JourneyTimeline from "../../components/JourneyTimeline";
import { academicService, appliedAIFocus, itjRole, languageAssessment, technicalExperience } from "../../content/experience";
import { pageMetadata } from "../metadata";

export const metadata = pageMetadata({
  title: "Experience",
  description: "Career milestones spanning computer engineering, embedded vision research, university teaching, applied AI, and open-source development.",
  path: "/experience/",
});

export default function ExperiencePage() {
  return (
    <>
      <h1>Experience</h1>
      <p className="page-intro">
        From computer engineering and graduate research to embedded vision, university teaching, and applied AI engineering.
      </p>
      <p>Public research datasets: <a href="https://www.kaggle.com/mmontiel">Kaggle profile</a>.</p>
      <section className="section-block" aria-labelledby="journey-heading">
        <div className="section-head"><h2 id="journey-heading">Professional journey</h2></div>
        <JourneyTimeline />
      </section>
      <section className="section-block" aria-labelledby="applied-ai-heading">
        <h2 id="applied-ai-heading">Applied AI at {itjRole.organization}</h2>
        <p className="page-intro">{appliedAIFocus}</p>
      </section>
      <section className="section-block prose" aria-labelledby="technical-experience-heading">
        <h2 id="technical-experience-heading">Collaborative technical experience</h2>
        <ul>{technicalExperience.map(({ area, detail }) => <li key={area}><strong>{area}:</strong> {detail}</li>)}</ul>
      </section>
      <section className="section-block prose" aria-labelledby="academic-service-heading">
        <h2 id="academic-service-heading">Academic service</h2>
        <ul>{academicService.map((activity) => <li key={activity}>{activity}</li>)}</ul>
        <h3>Language assessment</h3>
        <p>{languageAssessment}</p>
      </section>
    </>
  );
}
