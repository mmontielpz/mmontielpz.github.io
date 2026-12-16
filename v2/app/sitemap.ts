import type { MetadataRoute } from "next";
import { projects } from "../content/projects";
import { site } from "../content/site";
import { markdownArticles } from "../content/writing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/work/",
    "/research/",
    "/research/traffic-sign-detection/",
    "/research/egenet/",
    "/research/jetseg/",
    "/experience/",
    "/learn/",
    "/writing/",
    "/writing/ai-coding-agents-token-optimization/",
    "/services/",
    "/about/",
    "/contact/",
    ...projects.map((p) => `/work/${p.slug}/`),
    ...markdownArticles.map((a) => a.href),
  ];

  return staticRoutes.map((route) => ({
    url: `${site.url}${route}`,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
