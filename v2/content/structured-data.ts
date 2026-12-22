import { itjRole } from "./experience";
import { portrait } from "./portrait";
import { site } from "./site";

export const personId = `${site.url}/#person`;
export const personRef = { "@type": "Person", "@id": personId, name: site.fullName };

export const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: site.fullName,
  alternateName: [site.name, site.publishedName, "Miguel López, Ph.D."],
  url: site.url,
  image: `${site.url}${portrait.fallbackSrc}`,
  jobTitle: site.specialization,
  hasOccupation: { "@type": "Occupation", name: itjRole.role },
  worksFor: { "@type": "Organization", name: itjRole.organization },
  honorificSuffix: "Ph.D.",
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Instituto Politécnico Nacional" },
    { "@type": "CollegeOrUniversity", name: "Autonomous University of Baja California" },
  ],
  knowsAbout: ["Machine learning", "Computer vision", "Efficient deep learning", "Physical AI", "AI agents"],
  sameAs: [...site.profiles, ...site.academicProfiles].map((profile) => profile.href),
};

export const homeDescription = "Miguel López-Montiel (Miguel Lopez-Montiel), Ph.D., is a hands-on Machine Learning Engineer focused on Applied AI, Computer Vision, and Efficient ML — peer-reviewed research and open-source PyTorch and Python AI systems.";
