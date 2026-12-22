import Image from "next/image";
import Link from "next/link";
import TechnologyMark from "../components/TechnologyMark";
import { ContactRound, QrCode } from "lucide-react";
import ArtifactLink from "../components/ArtifactLink";
import ProfileLink from "../components/ProfileLink";
import ProjectMark from "../components/ProjectMark";
import FeaturedProject from "../components/physical-ai/FeaturedProject";
import { physicalAiProject } from "../content/physical-ai";
import { portrait } from "../content/portrait";
import { projects } from "../content/projects";
import { priorityPublications, publicationDateLabel, publications, scholarMetrics } from "../content/publications";
import { site } from "../content/site";
import { migratedArticles } from "../content/writing";
import { technologyMarks } from "../content/technology";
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
    title: "Edge AI & Efficient Computer Vision",
    description: "Compact deep learning models and embedded GPU experiments that measure the effect of compute constraints on inference.",
    evidence: "Segmentation on embedded GPUs",
    href: "/research/jetseg/",
  },
  {
    title: "Agentic Systems",
    description: "Open-source workflows for LLM coding agents, with scoped tasks, human review, and evaluation against tests and token use.",
    evidence: "Coding-agent evaluation workshop",
    href: "/writing/ai-coding-agents-token-optimization/",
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
    slug: "egenet",
    title: "Efficient traffic-sign classification",
    detail: "First author of this collaborative peer-reviewed study using asymmetric dilated separable convolutions to balance classification accuracy and embedded GPU inference throughput.",
    visualLabel: "ARCHITECTURE & BENCHMARK",
    visualSummary: "EBlock 1→4 · Asymmetric dilated separable conv",
    visualMetric: "11.47 ms (~87 FPS) Jetson · SN Computer Science 2026",
  },
  {
    slug: "kuwaken",
    title: "Agentic engineering framework",
    detail: "Open-source experimental alpha framework defining bounded workflows, human approval gates, and deterministic checks to keep AI coding agents reviewable.",
    visualLabel: "TWO-GATE VERIFICATION",
    visualSummary: "Gate 1 Scope → Bounded Exec → Offline Verify → Gate 2 Review",
    visualMetric: "Experimental Alpha · Python CLI · Automated CI checks",
  },
  {
    slug: "jetseg",
    title: "Semantic segmentation on embedded GPUs",
    detail: "First author of this arXiv preprint combining JetNet features with a RegSeg-derived decoder for pixel-level segmentation under embedded compute budgets.",
    visualLabel: "ENCODER–DECODER PIPELINE",
    visualSummary: "JetNet Encoder → RegSeg-derived Decoder → Pixel Classes",
    visualMetric: "CamVid & Jetson GPU · arXiv:2305.11419 Preprint",
  },
] as const;

const featuredProjects = selectedWork.flatMap((highlight) => {
  const project = projects.find(({ slug }) => slug === highlight.slug);
  return project ? [{ ...highlight, project }] : [];
});

export default function HomePage() {
  return (
    <div className={styles.home}>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: `${site.url}/`, publisher: { "@id": personId } }} />

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <p className={styles.name}>{site.name}</p>
          <h1 id="hero-title">{site.specialization}</h1>
          <p className={styles.identityRole}>Engineer · Researcher · Builder</p>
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
            <li>
              <Link className={styles.cardInlineLink} href="/card/">
                <QrCode size={16} aria-hidden="true" />
                Digital card
              </Link>
            </li>
          </ul>
        </div>
        <div className={styles.heroPortrait} data-professional-portrait>
          <Image src={portrait.src} alt={portrait.alt} width={portrait.size} height={portrait.size} priority unoptimized />
        </div>
      </section>

      <section id="selected-work" className="section-block" aria-labelledby="selected-work-heading" tabIndex={-1}>
        <div className="section-head">
          <h2 id="selected-work-heading">Selected work</h2>
          <Link href="/work/">All projects <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.work}>
          {featuredProjects.map(({ slug, title, detail, visualLabel, visualSummary, visualMetric, project }) => {
            const caseStudy = project.caseStudyHref ?? `/work/${slug}/`;
            return (
              <article key={slug} className={styles.workCard}>
                <p className={styles.meta}>{project.maturity}</p>
                <h3 className={styles.projectTitle}><ProjectMark project={project} /><Link href={caseStudy}>{project.name}</Link></h3>
                <p className={styles.workTitle}>{title}</p>
                <div className={styles.workVisual}>
                  <span className={styles.workVisualLabel}>{visualLabel}</span>
                  <p className={styles.workVisualSummary}>{visualSummary}</p>
                  <p className={styles.workVisualMetric}>{visualMetric}</p>
                </div>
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
          <FeaturedProject placement="home" />
        </div>
      </section>

      <section className="section-block" aria-labelledby="research-heading">
        <div className="section-head">
          <h2 id="research-heading">Research &amp; publications</h2>
          <Link href="/research/">Full publication list <span aria-hidden="true">→</span></Link>
        </div>
        <dl className={styles.researchSummary} aria-label="Verified research indicators">
          <div>
            <dt>Google Scholar ({scholarMetrics.retrieved})</dt>
            <dd>{scholarMetrics.citations} citations · h-index {scholarMetrics.hIndex} · i10-index {scholarMetrics.i10Index}</dd>
          </div>
          <div>
            <dt>Indexed record</dt>
            <dd>{publications.length} publications &amp; preprints</dd>
          </div>
          <div>
            <dt>Peer review (2024)</dt>
            <dd>Neural Computing and Applications · Cybernetics and Systems</dd>
          </div>
        </dl>
        <ul className={styles.entries}>
          {priorityPublications.map((publication) => (
            <li key={publication.url}>
              <p className={styles.meta}>{publication.type} · {publication.venue} · {publicationDateLabel(publication)}</p>
              <h3><a href={publication.url}>{publication.title}</a></h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-block" aria-labelledby="writing-heading">
        <div className="section-head">
          <h2 id="writing-heading">Writing, teaching &amp; speaking</h2>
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
        <p className={styles.sectionNote}>
          University teaching (UABC) and technical workshops: <Link href="/learn/">Learn hub</Link> · <Link href="/experience/#talks-heading">Talks &amp; workshops</Link>
        </p>
      </section>

      <section className="section-block" aria-labelledby="collaboration-heading">
        <div className="section-head">
          <h2 id="collaboration-heading">Expertise &amp; collaboration</h2>
          <Link href="/experience/">Full professional journey <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.expertise}>
          {expertise.map(({ title, description, evidence, href }) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link href={href}>{evidence}</Link>
            </article>
          ))}
        </div>
        <div className={styles.contactRow}>
          <p>Get in touch about applied AI engineering, research, or open-source collaboration.</p>
          <div className={styles.actions}>
            <Link className="button button-primary" href="/contact/">Contact &amp; profiles <span aria-hidden="true">→</span></Link>
            <Link className="button button-secondary" href="/card/">Digital business card</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
