import JourneyTimeline from "../../components/JourneyTimeline";
import { academicService, appliedAIFocus, conferencePresentations, honors, itjRole, languageAssessment, professionalDevelopment, selectedTalks, technicalExperience, workshops } from "../../content/experience";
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
      <section className="section-block prose" aria-labelledby="department-site-heading">
        <h2 id="department-site-heading">ITJ Labs department website</h2>
        <p>
          I built the <a href="https://itj-labs.github.io/department-site/">ITJ Labs department website</a> with Hugo, shared design tokens, and
          GitHub Actions deployment (<a href="https://github.com/ITJ-Labs/department-site">source</a>).
        </p>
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
