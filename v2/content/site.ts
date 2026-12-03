export const site = {
  name: "Miguel López, Ph.D.",
  fullName: "Miguel Angel Lopez-Montiel",
  url: "https://mmontielpz.github.io",
  headline: "From Research to Real-World AI Systems.",
  subheadline:
    "AI Engineer · Researcher · Builder · Technical Leader · Educator",
  trajectory: ["Research", "Apply", "Build", "Lead", "Teach"] as const,
  summary:
    "AI researcher and engineer with a Ph.D. in Digital Systems (IPN). I work at the intersection of machine learning, efficient computer vision, agentic engineering, and reproducible software systems.",
  profiles: [
    { label: "GitHub", href: "https://github.com/mmontielpz", handle: "@mmontielpz" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/miguel-angel-lopez-montiel/", handle: "miguel-angel-lopez-montiel" },
    { label: "ORCID", href: "https://orcid.org/0000-0001-5367-9801", handle: "0000-0001-5367-9801" },
    { label: "alphaXiv", href: "https://www.alphaxiv.org/@miguel-lopez-montiel", handle: "@miguel-lopez-montiel" },
    { label: "Hugging Face", href: "https://huggingface.co/mmontielpz", handle: "@mmontielpz" },
    { label: "X / Twitter", href: "https://x.com/mmontielpz", handle: "@mmontielpz" },
  ],
  navigation: [
    { label: "Work", href: "/work/" },
    { label: "Research", href: "/research/" },
    { label: "Experience", href: "/experience/" },
    { label: "Learn", href: "/learn/" },
    { label: "Writing", href: "/writing/" },
    { label: "Services", href: "/services/" },
    { label: "About", href: "/about/" },
  ],
} as const;
