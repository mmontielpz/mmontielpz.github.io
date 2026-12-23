import { ArrowDown, ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { physicalAiContributions, physicalAiDemo, physicalAiDiagrams, physicalAiStatus, physicalAiTechnologies, physicalAiWalkthrough } from "../../content/physical-ai";
import { physicalAiMedia } from "../../content/physical-ai-media";
import type { ProjectEntry } from "../../content/projects";
import TechnologyCard from "../TechnologyCard";
import Diagram from "./Diagram";
import EngineeringIcon from "./EngineeringIcon";
import WalkthroughPlayer from "./WalkthroughPlayer";
import { MediaGallery, ProjectCover, ProjectPhoto } from "./ProjectMedia";
import styles from "./PhysicalAi.module.css";

export default function CaseStudy({ project }: { project: ProjectEntry & { industry: NonNullable<ProjectEntry["industry"]> } }) {
  const { industry } = project;
  const { architectureStill, hardware, simulation, vision } = physicalAiMedia;
  return (
    <article className={styles.study}>
      <Link className={styles.back} href="/work/">← Back to Work</Link>
      <header className={styles.hero} id="project-hero">
        <div>
          <p className="hero-eyebrow">Physical AI / Industry R&amp;D</p>
          <h1>{project.name}</h1>
          <p className={styles.subtitle}>{industry.subtitle}</p>
          <p className={styles.projectMeta}>{project.role} · {industry.organization} · {industry.year}</p>
          <span className="badge">{project.maturity}</span>
          <ul className={`tag-list ${styles.heroTags}`} aria-label="Project technologies">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <div className={styles.heroActions}>
            <a className="button button-primary" href="#demonstration">Project demonstration <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="button button-secondary" href="#system-architecture">System architecture <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <ProjectCover id="physical-ai-hero" eager />
      </header>

      <section className={styles.walkthrough} id="walkthrough" aria-labelledby="walkthrough-heading" tabIndex={-1}>
        <div className={styles.walkIntro}>
          <p className={styles.walkEyebrow}>Full technical walkthrough · {physicalAiWalkthrough.duration}</p>
          <h2 id="walkthrough-heading">Technical walkthrough</h2>
          <p>{physicalAiWalkthrough.description}</p>
          <p>{physicalAiWalkthrough.evidenceNote}</p>
          <p className={styles.walkCredits}>
            Engineering team · {physicalAiWalkthrough.credits.map(({ name, role }) => `${name} (${role})`).join(", ")}.
          </p>
        </div>
        <WalkthroughPlayer />
      </section>

      <section className={styles.demo} id="demonstration" aria-labelledby="demo-heading" tabIndex={-1}>
        <div>
          <h2 id="demo-heading">Project demonstration</h2>
          <p>The team’s {physicalAiDemo.duration} demonstration shows the robotic arm reaching, grasping, and releasing objects into a bin. It is a short companion to the full technical walkthrough above.</p>
        </div>
        <div className={styles.demoActions}>
          <a className="button button-secondary" href={physicalAiDemo.url} target="_blank" rel="noopener noreferrer">
            LinkedIn Post <ExternalLink size={16} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="#perception-to-action">Explore the workflow <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <div className={styles.demoPlayer}>
          <iframe
            src={physicalAiDemo.embedUrl}
            title="Vision-Guided Pick and Place System demonstration on LinkedIn"
            width={960}
            height={540}
            loading="lazy"
            allow="fullscreen; autoplay 'none'"
            allowFullScreen
          />
        </div>
      </section>

      <section className={styles.section} id="overview" aria-labelledby="overview-heading">
        <h2 id="overview-heading">Project overview</h2>
        <div className={styles.copy}>
          <p>{project.problem}</p>
          <p>{project.motivation}</p>
        </div>
      </section>

      <MediaGallery id="hardware-gallery" title="Prototype hardware" images={hardware} />

      <section className={styles.section} id="perception-to-action" aria-labelledby="perception-heading" tabIndex={-1}>
        <h2 id="perception-heading">Perception to action</h2>
        <div className={styles.copy}>
          <p>Camera images inform object detection. Inverse kinematics relates a target grasp to the arm’s joint positions. The demonstration shows the arm reaching for objects and releasing them into the bin.</p>
        </div>
        <Diagram id="perception-diagram" diagram={physicalAiDiagrams.perception} />
      </section>

      <section className={styles.section} id="system-architecture" aria-labelledby="architecture-heading" tabIndex={-1}>
        <h2 id="architecture-heading">System architecture</h2>
        <div className={styles.copy}><p>{project.architecture}</p></div>
        <Diagram id="architecture-diagram" diagram={physicalAiDiagrams.architecture} />
        {architectureStill && <div className={styles.architectureMedia}><ProjectPhoto image={architectureStill} /></div>}
      </section>

      {(simulation.length > 0 || vision.length > 0) && (
        <div className={styles.evidence}>
          <MediaGallery id="simulation-gallery" title="MuJoCo simulation" images={simulation} />
          <MediaGallery id="vision-gallery" title="Computer vision experiments" images={vision} />
        </div>
      )}

      <section className={styles.section} id="engineering-approach" aria-labelledby="approach-heading">
        <h2 id="approach-heading">Engineering approach</h2>
        <div className={styles.copy}>
          <p>Simulation lets the team exercise motion plans before commanding the physical arm. Progressive hardware checks then help pinpoint whether an issue comes from the controller, the mechanism, or the handoff from vision to motion.</p>
        </div>
        <Diagram id="workflow-diagram" diagram={physicalAiDiagrams.workflow} />
      </section>

      <section className={styles.section} id="contributions" aria-labelledby="contributions-heading">
        <h2 id="contributions-heading">My contributions</h2>
        <ul className={`${styles.engineeringCards} ${styles.contributions}`}>
          {physicalAiContributions.map(({ title, detail, icon }) => (
            <li key={title}>
              <span className={styles.cardIcon}><EngineeringIcon name={icon} size={25} /></span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} id="technologies" aria-labelledby="technologies-heading">
        <h2 id="technologies-heading">Technologies</h2>
        <ul className={styles.engineeringCards}>
          {physicalAiTechnologies.map((technology) => (
            <TechnologyCard
              key={technology.name}
              name={technology.name}
              status={technology.status}
              detail={technology.detail}
              icon={<EngineeringIcon name={technology.icon} size={25} />}
              documentation={"resource" in technology ? technology.resource : undefined}
            />
          ))}
        </ul>
      </section>

      <section className={styles.section} id="project-status" aria-labelledby="status-heading">
        <h2 id="status-heading">Project status and attribution</h2>
        <div className={styles.copy}>
          <p>The prototype was developed collaboratively at {industry.organization}. The engineering team shared robotics development, computer vision work, and technical implementation.</p>
          <p>Demonstration credits · {physicalAiDemo.credits.join(", ")}.</p>
          <dl className={styles.status}>
            {physicalAiStatus.map(({ label, description }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </article>
  );
}
