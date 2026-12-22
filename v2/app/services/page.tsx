import { pageMetadata } from "../metadata";
import Link from "next/link";
import { services } from "../../content/services";

export const metadata = pageMetadata({
  title: "Expertise & Collaboration",
  description:
    "Scoped areas of machine learning engineering, computer vision, agentic workflows, research advisory, and technical workshops.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <p className="hero-eyebrow">Collaboration &amp; Technical Advisory Scope</p>
      <h1>Expertise &amp; Collaboration</h1>
      <p className="page-intro">
        Scoped areas where my background in machine learning engineering, embedded computer vision, agentic workflows,
        and scientific research can support engineering teams and research collaborations.
      </p>

      <div className="notice-box">
        <strong>Collaboration boundary:</strong> This page outlines potential technical collaboration areas and
        typical deliverables grounded in public open-source work. It does not advertise fixed commercial availability,
        pricing, client endorsements, or guaranteed outcomes, and any engagement is subject to employer and
        conflict-of-interest boundaries.
      </div>

      <div className="card-grid">
        {services.map((service) => (
          <article key={service.title} className="card">
            <h2>{service.title}</h2>
            <p>{service.problems}</p>
            <ul style={{ margin: ".35rem 0 0", paddingLeft: "1.15rem", color: "var(--muted)", fontSize: ".9rem" }}>
              {service.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <div className="card-links">
              {service.supportingProjects.map((sp) => (
                <Link key={sp.href} href={sp.href}>{sp.label} →</Link>
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
