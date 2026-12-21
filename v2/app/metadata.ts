import type { Metadata } from "next";
import { site } from "../content/site";

const preview = {
  url: new URL("/og-image.png", site.url).href,
  width: 1200,
  height: 630,
  alt: `M monogram, the personal mark of ${site.name}`,
};

// Canonical social preview metadata aligned with the homepage title and positioning.
const homeSocial = {
  title: `${site.name} | ${site.specialization}`,
  description: "Hands-on Machine Learning Engineer focused on Applied AI, Computer Vision, and Efficient ML — peer-reviewed research and open-source PyTorch and Python AI systems.",
};

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Path of the fuller page when this one only summarizes it. */
  canonical?: string;
};

export function pageMetadata({ title, description, path, type = "website", canonical }: PageMetadata): Metadata {
  const isHome = path === "/";
  const socialTitle = isHome ? `${site.name} | ${site.specialization}` : `${title} | ${site.name}`;
  const url = new URL(canonical ?? path, site.url).href;
  const social = isHome ? homeSocial : { title: socialTitle, description };

  return {
    title: isHome ? { absolute: socialTitle } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      ...social,
      siteName: site.name,
      locale: "en_US",
      images: [{ ...preview, type: "image/png" }],
    },
    twitter: { card: "summary_large_image", ...social, images: [preview] },
  };
}
