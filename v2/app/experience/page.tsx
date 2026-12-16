import JourneyTimeline from "../../components/JourneyTimeline";
import { academicService, appliedAIFocus, conferencePresentations, honors, itjRole, languageAssessment, professionalDevelopment, selectedTalks, technicalExperience, workshops } from "../../content/experience";
import { pageMetadata } from "../metadata";

export const metadata = pageMetadata({
  title: "Experience",
  description: "Career milestones spanning computer engineering, embedded vision research, university teaching, applied AI, and open-source development.",
  path: "/experience/",
});

const sections = [
  ["roles-heading", "Roles"],
  ["education-section-heading", "Education"],
  ["milestones-heading", "Research milestones"],
  ["talks-heading", "Talks and workshops"],
  ["honors-heading", "Honors"],
  ["academic-service-heading", "Academic service"],
] as const;

export default function ExperiencePage() {
  return (
    <>
      <h1>Experience</h1>
      <p className="page-intro">
        From computer engineering and graduate research to embedded vision, university teaching, and applied AI engineering.
      </p>
      <p>Public research datasets: <a href="https://www.kaggle.com/mmontiel">Kaggle profile</a>.</p>
      <nav className="jump-links" aria-label="On this page">
        <ul>
          {sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
        </ul>
      </nav>
      <section className="section-block" aria-labelledby="roles-heading">
        <div className="section-head"><h2 id="roles-heading">Professional roles</h2></div>
        <JourneyTimeline group="role" label="Professional roles" />
      </section>
      <section className="section-block" aria-labelledby="education-section-heading">
        <div className="section-head"><h2 id="education-section-heading">Education</h2></div>
        <JourneyTimeline group="education" label="Education" />
      </section>
      <section className="section-block" aria-labelledby="milestones-heading">
        <div className="section-head"><h2 id="milestones-heading">Research and project milestones</h2></div>
        <JourneyTimeline group="milestone" label="Research milestones" />
      </section>
      <section className="section-block" aria-labelledby="applied-ai-heading">
        <h2 id="applied-ai-heading">Applied AI at {itjRole.organization}</h2>
        <p className="page-intro">{appliedAIFocus}</p>
      </section>
      <section className="section-block prose" aria-labelledby="technical-experience-heading">
        <h2 id="technical-experience-heading">Collaborative technical experience</h2>
        <ul>{technicalExperience.map(({ area, detail }) => <li key={area}><strong>{area}:</strong> {detail}</li>)}</ul>
      </section>
      <section className="section-block prose" aria-labelledby="honors-heading">
        <h2 id="honors-heading">Honors and awards</h2>
        <ul>{honors.map((honor) => <li key={honor.title}><strong>{honor.year} · {honor.title}.</strong> {honor.detail}</li>)}</ul>
      </section>
      <section className="section-block prose" aria-labelledby="talks-heading">
        <h2 id="talks-heading">Talks and workshops</h2>
        <h3>Workshops taught</h3>
        <ul>{workshops.map((item) => <li key={item.title}><strong>{item.title}.</strong> {item.venue}, {item.date}.</li>)}</ul>
        <h3>Selected talks</h3>
        <ul>{selectedTalks.map((item) => <li key={item.title}><strong>{item.title}.</strong> {item.venue}, {item.date}.</li>)}</ul>
        <h3>Conference presentations</h3>
        <ul>{conferencePresentations.map((item) => <li key={item.title}><strong>{item.title}.</strong> {item.venue}, {item.date}. {item.role}.</li>)}</ul>
      </section>
      <section className="section-block prose" aria-labelledby="development-heading">
        <h2 id="development-heading">Professional development</h2>
        <ul>{professionalDevelopment.map((item) => <li key={item}>{item}</li>)}</ul>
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
