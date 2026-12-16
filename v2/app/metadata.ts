import type { Metadata } from "next";
import { site } from "../content/site";

const preview = {
  url: new URL("/og-image.png", site.url).href,
  width: 1200,
  height: 630,
  alt: `M monogram, the personal mark of ${site.name}`,
};

// How a shared link to the homepage reads. Its page title and search description are separate.
const homeSocial = {
  title: `${site.name} | AI Research & Engineering`,
  description: "Building efficient AI systems across machine learning, computer vision, edge computing and Physical AI.",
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
