import Image from "next/image";
import Link from "next/link";
import { physicalAiMedia } from "../content/physical-ai-media";
import { mediaFor, type ResearchImage } from "../content/research-media";
import TechnologyMark from "../components/TechnologyMark";
import { ContactRound } from "lucide-react";
import ArtifactLink from "../components/ArtifactLink";
import JourneyTimeline from "../components/JourneyTimeline";
import ProfileLink from "../components/ProfileLink";
import ProfessionalPortrait from "../components/ProfessionalPortrait";
import ProjectMark from "../components/ProjectMark";
import FeaturedProject from "../components/physical-ai/FeaturedProject";
import { physicalAiProject } from "../content/physical-ai";
import { projects } from "../content/projects";
import { priorityPublications, publicationDateLabel } from "../content/publications";
import { site } from "../content/site";
import { migratedArticles } from "../content/writing";
import { technicalStack, technologyMarks } from "../content/technology";
import JsonLd from "../components/JsonLd";
import { homeDescription, personId } from "../content/structured-data";
import { pageMetadata } from "./metadata";
import styles from "./home.module.css";

export const metadata = pageMetadata({ title: site.specialization, description: homeDescription, path: "/" });

const expertise = [
  {
    title: "Machine Learning",
    description: "Deep learning for image classification and semantic segmentation, with experiments that measure model accuracy and inference speed.",
    evidence: "Research on traffic-sign classification",
    href: "/research/egenet/",
  },
  {
    title: "Agentic Systems",
    description: "Open-source workflows for LLM coding agents, with scoped tasks, human review, and evaluation against tests and token use.",
    evidence: "Coding-agent evaluation workshop",
    href: "/writing/ai-coding-agents-token-optimization/",
  },
  {
    title: "Edge AI & Efficient Computer Vision",
    description: "Compact deep learning models and embedded GPU experiments that measure the effect of compute constraints on inference.",
    evidence: "Segmentation on embedded GPUs",
    href: "/research/jetseg/",
  },
  {
    title: "Physical AI & Robotics",
    description: "Vision-guided manipulation, motion planning in simulation, and hands-on prototyping with an embedded controller.",
    evidence: "Vision-guided robotics case study",
    href: `/work/${physicalAiProject.slug}/`,
  },
] as const;

const selectedWork = [
  {
    slug: "kuwaken",
    title: "Agentic engineering framework",
    detail: "I created KUWAKEN to keep AI coding agents within scope and make changes reviewable. It defines bounded workflows, human approval gates, and automated checks.",
  },
  {
    slug: "jetseg",
    title: "Semantic segmentation on embedded GPUs",
    detail: "I contributed to the model development, PyTorch implementation, and experiments. The encoder–decoder uses JetNet features and a RegSeg-derived decoder for pixel labeling under a compute budget.",
  },
  {
    slug: "egenet",
    title: "Efficient traffic-sign classification",
    detail: "I am first author of this collaborative study. We used asymmetric dilated separable convolutions to limit compute and evaluated classification accuracy and inference throughput in separate experiments.",
  },
] as const;

const featuredProjects = selectedWork.flatMap((highlight) => {
  const project = projects.find(({ slug }) => slug === highlight.slug);
  return project ? [{ ...highlight, project }] : [];
});

const trajectory = [
  { period: "2017–2020 · Institutional R&D", title: "autoNOMO Mini autonomous driving research", href: "/work/autonomo-mini/", image: mediaFor("autonomoCover")[0] as ResearchImage },
  { period: "2020–2023 · Doctoral Research", title: "Efficient deep learning for traffic signs", href: "/research/traffic-sign-detection/", image: (mediaFor("doctoralDetections") as ResearchImage[]).find(({ src }) => src.endsWith("det-prohibitory.webp"))! },
  { period: "2026 · Industry R&D", title: "Physical AI pick-and-place prototype", href: `/work/${physicalAiProject.slug}/`, image: physicalAiMedia.simulation[0] },
];

export default function HomePage() {
  return (
    <div className={styles.home}>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: `${site.url}/`, publisher: { "@id": personId } }} />
      <section className={styles.hero} aria-labelledby="hero-title">
        <div>
          <p className={styles.name}>{site.name}</p>
          <h1 id="hero-title">{site.specialization}</h1>
          <p className={styles.secondaryIdentity}>{site.secondaryIdentity}</p>
          <p className={styles.lede}>{site.summary}</p>
          <div className={styles.actions}>
            <a className="button button-primary" href="#selected-work">Selected work <span aria-hidden="true">↓</span></a>
            <Link className="button button-secondary" href="/contact/">Contact <ContactRound size={17} aria-hidden="true" /></Link>
          </div>
          <ul className={styles.profiles} aria-label="Professional profiles">
            {site.profiles.slice(0, 4).map((profile) => (
              <li key={profile.href}><ProfileLink profile={profile} /></li>
            ))}
          </ul>
        </div>
        <ProfessionalPortrait />
      </section>

      <section id="selected-work" className="section-block" aria-labelledby="selected-work-heading" tabIndex={-1}>
        <div className="section-head">
          <h2 id="selected-work-heading">Selected work</h2>
          <Link href="/work/">All projects <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.work}>
          <FeaturedProject placement="home" />
          {featuredProjects.map(({ slug, title, detail, project }) => {
            const caseStudy = project.caseStudyHref ?? `/work/${slug}/`;
            return (
              <article key={slug} className={styles.workCard}>
                <p className={styles.meta}>{project.maturity}</p>
                <h3 className={styles.projectTitle}><ProjectMark project={project} /><Link href={caseStudy}>{project.name}</Link></h3>
                <p className={styles.workTitle}>{title}</p>
                <p>{detail}</p>
                <ul className={styles.tools} aria-label={`${project.name} technologies`}>
                  {project.technologies.slice(0, 3).map((technology) => {
                    const mark = technologyMarks[technology];
                    return <li key={technology}>{mark && <TechnologyMark name={mark} />}{technology}</li>;
                  })}
                </ul>
                <ul className={styles.links} aria-label={`${project.name} evidence`}>
                  <li><Link href={caseStudy}>Case study<span className={styles.srOnly}> for {project.name}</span></Link></li>
                  {project.repoUrl && <li><ArtifactLink href={project.repoUrl} type="repository">Code<span className={styles.srOnly}> for {project.name}</span></ArtifactLink></li>}
                  {project.paperUrl && <li><ArtifactLink href={project.paperUrl} type="publication">{slug === "jetseg" ? "Preprint" : "Paper"}<span className={styles.srOnly}> for {project.name}</span></ArtifactLink></li>}
                </ul>
              </article>
            );
          })}
        </div>
        <ol className={styles.trajectory} aria-label="Research and engineering trajectory">
          {trajectory.map(({ period, title, href, image }) => (
            <li key={href}>
              <Image src={image.src} width={image.width} height={image.height} alt={image.alt} unoptimized />
              <span>{period}</span>
              <Link href={href}>{title}</Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="section-block" aria-labelledby="expertise-heading">
        <div className="section-head"><h2 id="expertise-heading">Technical expertise</h2></div>
        <div className={styles.expertise}>
          {expertise.map(({ title, description, evidence, href }) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link href={href}>{evidence}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" aria-labelledby="stack-heading">
        <div className="section-head"><h2 id="stack-heading">Technology stack</h2></div>
        <dl className={styles.stack}>
          {technicalStack.map(({ title, context, technologies, evidence }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>
                <p className={styles.meta}>{context}</p>
                <ul className={styles.tools} aria-label={`${title} technologies`}>
                  {technologies.map((technology) => {
                    const mark = technologyMarks[technology];
                    return <li key={technology}>{mark && <TechnologyMark name={mark} />}{technology}</li>;
                  })}
                </ul>
                <ul className={styles.links} aria-label={`${title} evidence`}>
                  {evidence.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link></li>)}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section-block" aria-labelledby="research-heading">
        <div className="section-head">
          <h2 id="research-heading">Research &amp; publications</h2>
          <Link href="/research/">Full publication list <span aria-hidden="true">→</span></Link>
        </div>
        <ul className={styles.entries}>
          {priorityPublications.map((publication) => (
            <li key={publication.url}>
              <p className={styles.meta}>{publication.type} · {publication.venue} · {publicationDateLabel(publication)}</p>
              <h3><a href={publication.url}>{publication.title}</a></h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-block" aria-labelledby="experience-heading">
        <div className="section-head">
          <h2 id="experience-heading">Professional experience</h2>
          <Link href="/experience/">Full professional journey <span aria-hidden="true">→</span></Link>
        </div>
        <JourneyTimeline compact />
      </section>

      <section className="section-block" aria-labelledby="writing-heading">
        <div className="section-head">
          <h2 id="writing-heading">Technical writing</h2>
          <Link href="/writing/">All writing <span aria-hidden="true">→</span></Link>
        </div>
        <ul className={styles.entries}>
          {migratedArticles.map((post) => (
            <li key={post.slug}>
              <p className={styles.meta}><time dateTime={post.date}>{post.date}</time>{post.sourceFile ? "" : " · Engineering workshop"}</p>
              <h3><Link href={post.href}>{post.title}</Link></h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-block" aria-labelledby="contact-heading">
        <div className="section-head"><h2 id="contact-heading">Contact</h2></div>
        <p>Get in touch about applied AI engineering, research, or open-source collaboration.</p>
        <Link className="button button-primary" href="/contact/">Contact &amp; profiles <span aria-hidden="true">→</span></Link>
      </section>
    </div>
  );
}
