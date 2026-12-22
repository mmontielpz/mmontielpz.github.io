import Link from "next/link";
import ProfessionalPortrait from "../../components/ProfessionalPortrait";
import { itjRole } from "../../content/experience";
import { site } from "../../content/site";
import JsonLd from "../../components/JsonLd";
import { personRef } from "../../content/structured-data";
import { pageMetadata } from "../metadata";

export const metadata = pageMetadata({
  title: "About",
  description: "Miguel López-Montiel on his Ph.D. research, applied AI engineering, Physical AI, and open-source agentic systems.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <article className="prose">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", url: `${site.url}/about/`, mainEntity: personRef }} />
      <ProfessionalPortrait />
      <h1>About</h1>
      <p className="page-intro">
        I’m Miguel López-Montiel (published as {site.publishedName}), a hands-on Machine Learning Engineer with a Ph.D. in Digital Systems from CITEDI-IPN.
        I started in <Link href="/research/#autonomous-systems">autonomous vehicle perception and robotics</Link>, where working with limited compute shaped the questions I ask about vision models.
        That path runs from the <Link href="/work/autonomo-mini/">autoNOMO Mini institutional research</Link> (2017–2020) to my{" "}
        <Link href="/research/traffic-sign-detection/">doctoral research on efficient deep learning for traffic-sign detection and classification</Link> (2020–2023).
      </p>
      <p>
        I worked with collaborators on <Link href="/research/jetseg/">JetSeg</Link> for semantic segmentation and{" "}
        <Link href="/research/egenet/">EGENet</Link> for traffic-sign classification. Those projects taught me to evaluate model behavior
        alongside hardware constraints and to document the conditions behind each result.
      </p>
      <p>
        I’m a {itjRole.role} at {itjRole.organization}. At ITJ Labs, I led the project and assembled the robotic arm for a{" "}
        <Link href="/work/vision-guided-pick-and-place/">vision-guided Physical AI prototype</Link> developed with the engineering team.
        In my independent work, I created{" "}
        <Link href="/work/kuwaken/">KUWAKEN</Link> to make coding-agent changes easier to scope, test, and review.
      </p>
      <p>
        I’ve taught at Universidad Autónoma de Baja California and continue to write about{" "}
        <Link href="/writing/">machine learning fundamentals and coding-agent experiments</Link>. I also independently
        mentor aspiring engineers and researchers as they explore paths in data, software, AI, science, and technology,
        sharing what I have learned through research, engineering, and teaching. You can find my academic and
        professional history on the <Link href="/experience/">Experience page</Link>, and public research datasets on{" "}
        <a href="https://www.kaggle.com/mmontiel">Kaggle</a>.
      </p>
    </article>
  );
}
