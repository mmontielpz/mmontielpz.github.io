import { pageMetadata } from "../metadata";
import Link from "next/link";
import { services } from "../../content/services";

export const metadata = pageMetadata({
  title: "Expertise & Collaboration",
  description:
    "Independent AI research and engineering services in applied AI, computer vision, efficient ML, Edge AI, and research prototyping.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <p className="hero-eyebrow">Independent AI research and engineering</p>
      <h1>Expertise &amp; Collaboration</h1>
      <p className="page-intro">
        I help engineering and research teams investigate technical questions, assess feasibility, and build AI systems.
        My focus is applied AI, Computer Vision, Efficient ML, Edge AI, and research prototyping.
      </p>

      <div className="notice-box">
        <strong>Engagement boundaries.</strong> Independent engagements are subject to employer obligations and
        conflict-of-interest review. The linked evidence comes from public research and open-source work, with
        project roles, credits, and limitations documented in the case studies.
      </div>

      <div className="card-grid">
        {services.map((service) => (
          <article key={service.title} className="card">
            <h2>{service.title}</h2>
            <p>{service.problem}</p>
            <ul style={{ margin: ".35rem 0 0", paddingLeft: "1.15rem", color: "var(--muted)", fontSize: ".9rem" }}>
              {service.deliverables.map((deliverable) => (
                <li key={deliverable}>{deliverable}</li>
              ))}
            </ul>
            <div className="card-links">
              {service.supportingProjects.map(({ href, label }) => (
                <Link key={href} href={href}>{label} <span aria-hidden="true">→</span></Link>
              ))}
            </div>
          </article>
        ))}
      </div>

      <section className="section-block prose" aria-labelledby="engagement-heading">
        <h2 id="engagement-heading">How engagements work</h2>
        <p>
          We agree on the objective, deliverables, and acceptance criteria before work starts. At each milestone,
          we review the evidence and decide whether to continue, adjust scope, or close the engagement.
        </p>
        <a className="button button-primary" href="/contact/#project-inquiry">Discuss a project</a>
      </section>
    </>
  );
}
