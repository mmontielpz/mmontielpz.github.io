import { itjRole } from "./experience";
import { site } from "./site";

export const personId = `${site.url}/#person`;
export const personRef = { "@type": "Person", "@id": personId, name: site.fullName };

export const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: site.fullName,
  alternateName: [site.name, site.publishedName],
  url: site.url,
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

export const homeDescription = "Miguel Lopez-Montiel (Miguel López), Ph.D., builds applied AI systems: efficient computer vision on edge hardware, Physical AI prototypes, and agent testing.";
