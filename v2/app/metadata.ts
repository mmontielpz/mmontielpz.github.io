import type { Metadata } from "next";
import { site } from "../content/site";

const preview = {
  url: new URL("/og-card.png", site.url).href,
  width: 1200,
  height: 630,
  alt: `${site.name} · ${site.specialization}`,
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

  return {
    title: isHome ? { absolute: socialTitle } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title: socialTitle,
      description,
      siteName: site.name,
      locale: "en_US",
      images: [{ ...preview, type: "image/png" }],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [preview] },
  };
}
