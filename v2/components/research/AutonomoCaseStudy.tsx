import { ArrowDown, ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { autonomoAwards, autonomoContributions, autonomoFlows, autonomoHardware, autonomoHighlights, autonomoMini, autonomoPublications, autonomoRecords, autonomoRosGraph, autonomoTechnologies, autonomoTimeline, autonomoWorkspace } from "../../content/autonomo-mini";
import { mediaFor } from "../../content/research-media";
import EngineeringIcon from "../physical-ai/EngineeringIcon";
import base from "../physical-ai/PhysicalAi.module.css";
import { AutonomoCover } from "./Covers";
import { Disclosure, Featured } from "./Editorial";
import editorial from "./Editorial.module.css";
import ResearchEvolution from "./ResearchEvolution";
import { Gallery, Section, Timeline } from "./Sections";
import styles from "./Research.module.css";

export default function AutonomoCaseStudy() {
  const hasVideo = mediaFor("autonomoFeatured").length > 0;
  const [certificate] = mediaFor("autonomoAwards");

  return (
    <article className={base.study}>
      <Link className={base.back} href="/work/">← Back to Work</Link>
      <header className={`${base.hero} ${editorial.hero}`}>
        <div>
          <p className="hero-eyebrow">Autonomous Systems / Embedded AI / Computer Vision</p>
          <h1>{autonomoMini.name}</h1>
          <p className={base.subtitle}>{autonomoMini.subtitle}</p>
          <p className={base.projectMeta}>{autonomoMini.meta}</p>
          <ul className={`tag-list ${base.heroTags}`} aria-label="Project technologies">
            {autonomoMini.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <div className={base.heroActions}>
            <a className="button button-primary" href="#demonstration">{hasVideo ? "Watch the vehicle" : "Experiments"} <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="button button-secondary" href="#publications">Publications <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <AutonomoCover id="autonomo-hero" eager />
      </header>

      <ul className={editorial.highlights} aria-label="Research highlights">
        {autonomoHighlights.map((item) => (
          <li key={item.value}>
            <strong>{item.value}</strong>
            <span>{item.title}</span>
            <p>{item.detail}</p>
          </li>
        ))}
      </ul>

      <Section id="contributions" title="Technical contributions">
        <div className={editorial.body}>
          <ul className={editorial.contributions} aria-label="Contributions">
            {autonomoContributions.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p className={editorial.scope}>{item.scope}</p>
                <p>{item.detail}</p>
              </li>
            ))}
          </ul>
          <p className={editorial.muted}>Research period: 2017–2020. Formal internship: January to May 2017.</p>
        </div>
      </Section>

      <Section id="demonstration" title={hasVideo ? "Demonstration" : "Experiments"}>
        <div className={editorial.wide}>
          <Featured slot="autonomoFeatured" />
          <p className={editorial.muted}>Parallel parking with LiDAR, PID and fuzzy control was CITEDI-IPN team research, recorded as experimental runs rather than validated autonomous operation.</p>
          {mediaFor("autonomoAdas").length > 0 && (
            <div className={editorial.disclosures}>
              <Disclosure title="More recordings" hint="Vehicle, simulation, and ROS terminal">
                <Gallery slot="autonomoAdas" label="Physical vehicle experiments" />
                <Gallery slot="autonomoParkingSimulation" label="Parking simulations" />
                <Gallery slot="autonomoTerminals" label="ROS terminal recordings" />
              </Disclosure>
            </div>
          )}
        </div>
      </Section>

      <Section id="system-architecture" title="System architecture">
        <div className={editorial.body}>
          <p className={editorial.muted}>Platform design and simulation development, presented as separate layers rather than one integrated driving system.</p>
        </div>
        <div className={editorial.wide}>
          <ul className={editorial.flows} aria-label="Architecture overview">
            {autonomoFlows.map((flow) => (
              <li key={flow.title}>
                <div><h3>{flow.title}</h3><p>{flow.note}</p></div>
                <ol className={editorial.steps}>{flow.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              </li>
            ))}
          </ul>
          <p className={editorial.muted}>Ackermann steering geometry remained open, so simulated steering differs from the physical vehicle.</p>
          <ul className={editorial.techs} aria-label="Technologies">
            {autonomoTechnologies.map((item) => (
              <li key={item.name}>
                {"brand" in item
                  // eslint-disable-next-line @next/next/no-img-element -- unaltered vector logo
                  ? <img src={item.brand} alt="" />
                  : <EngineeringIcon name={item.icon} size={20} />}
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
          <div className={editorial.disclosures}>
            <Disclosure title="Hardware specifications" hint="Six components">
              <p className={editorial.muted}>The autoNOMO Mini is a research platform from Freie Universität Berlin.</p>
              <dl className={editorial.terms}>
                {autonomoHardware.components.map((item) => (
                  <div key={item.name}>
                    <dt>{item.name}<small>{item.basis}</small></dt>
                    <dd>{item.detail}</dd>
                  </div>
                ))}
              </dl>
              <p className={editorial.muted}>{autonomoHardware.support}</p>
              <Gallery slot="autonomoHardware" label="Annotated hardware" />
            </Disclosure>
            <Disclosure title="ROS architecture" hint="Nodes, topics, and workspace">
              <div className={styles.tableWrap} role="region" aria-label={autonomoRosGraph.title} tabIndex={0}>
                <table className={styles.graph}>
                  <caption>{autonomoRosGraph.title}</caption>
                  <thead><tr><th scope="col">Publisher</th><th scope="col">Topic</th><th scope="col">Subscriber</th><th scope="col">Origin</th></tr></thead>
                  <tbody>
                    {autonomoRosGraph.rows.map((row) => (
                      <tr key={row.from}><th scope="row">{row.from}</th><td>{row.topic}</td><td>{row.to}</td><td>{row.owner}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <dl className={editorial.terms} aria-label="ROS workspace packages">
                {autonomoWorkspace.map((item) => <div key={item.name}><dt><code>{item.name}</code></dt><dd>{item.detail}</dd></div>)}
              </dl>
              <Gallery slot="autonomoSoftware" label="Workspace and node graph" />
            </Disclosure>
          </div>
        </div>
      </Section>

      <Section id="publications" title="Publications and recognition">
        <div className={editorial.body}>
          <ol className={editorial.list} aria-label="Publications">
            {autonomoPublications.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                {"href" in item && <p><a href={item.href}>DOI<span className={styles.srOnly}> for {item.title}</span> <ExternalLink size={13} aria-hidden="true" /></a></p>}
              </li>
            ))}
          </ol>
        </div>
        <div className={editorial.wide} id="recognition">
          <Featured slot="autonomoTeam" />
          <ol className={editorial.timeline} aria-label="Recognition">
            {autonomoAwards.map((item) => (
              <li key={item.title}>
                <time dateTime={item.dateTime}>{item.date}</time>
                <div>{item.title}<span>{item.detail}</span></div>
              </li>
            ))}
          </ol>
          <div className={editorial.disclosures}>
            {certificate?.kind === "image" && (
              <Disclosure title="Fourth-place certificate" thumbnail={certificate.src}>
                <Gallery slot="autonomoAwards" label="Recognition documents" />
              </Disclosure>
            )}
            <Disclosure title="Talks and exhibitions" hint="2017–2018">
              <ol className={editorial.timeline} aria-label="Talks and exhibitions">
                {autonomoRecords.map((item) => (
                  <li key={`${item.dateTime}-${item.title}`}>
                    <time dateTime={item.dateTime}>{item.date}</time>
                    <div>{item.title}<span>{item.detail}</span></div>
                  </li>
                ))}
              </ol>
            </Disclosure>
          </div>
        </div>
      </Section>

      <Section id="research-evolution" title="Research evolution">
        <div className={editorial.body}><ResearchEvolution /></div>
      </Section>

      <Section id="deep-dive" title="Technical deep dive">
        <div className={editorial.body}>
          <div className={editorial.disclosures}>
            <Disclosure title="Research trajectory" hint="2017–2020">
              <Timeline label="autoNOMO research trajectory" items={autonomoTimeline} />
            </Disclosure>
            <Disclosure title="Simulation and mapping" hint="Gazebo, RViz, Hector SLAM">
              <p className={editorial.muted}>A manual command path drove the simulated vehicle. A separate sensor path fed LiDAR scans to Hector SLAM for mapping under teleoperation, with the camera and raw scans shown in RViz.</p>
              <Gallery slot="autonomoSimulation" label="Simulation captures" />
            </Disclosure>
            <Disclosure title="Lane detection" hint="Coauthored, 2020">
              <p className={editorial.muted}>Python and OpenCV on camera footage from a 1:10-scale vehicle: perspective transformation, HSV masking, sliding windows, lane-center estimation, and a steering angle.</p>
              <p className={editorial.muted}>On six prerecorded videos, frame-level detection failure was below 5% in the four good-driving cases and higher in the two poor-driving cases. The study measures perception on recorded video; closed-loop driving was proposed as future work.</p>
              <Gallery slot="autonomoPerception" label="Lane detection figures" />
            </Disclosure>
            <Disclosure title="Traffic-sign preprocessing" hint="Coauthored, 2019">
              <p className={editorial.muted}>Speed-limit digits from LISA dataset crops, segmented by hand, enhanced with adaptive histogram equalization and morphology, and classified by a modified LeNet-5 trained on MNIST.</p>
              <Gallery slot="autonomoSigns" label="Preprocessing figures" />
            </Disclosure>
            {mediaFor("autonomoEvents").length > 0 && (
              <Disclosure title="Photographs" hint="Platform, competition, and exhibitions">
                <Gallery slot="autonomoPlatform" label="Vehicle platform" />
                <Gallery slot="autonomoEvents" label="Event photographs" />
              </Disclosure>
            )}
          </div>
        </div>
      </Section>

      <Section id="attribution" title="Research credits">
        <div className={base.copy}>
          <p>Research program: CITEDI-IPN and the AutoNOMOS team. Contributions are identified as individual, coauthored, or team work; publications and awards list their coauthors.</p>
          <p><a href={autonomoMini.platformReference}>AutoModelCar platform documentation</a> is maintained by the platform’s authors. Python is a trademark of the Python Software Foundation; the C++ logo implies no endorsement.</p>
        </div>
      </Section>
    </article>
  );
}
