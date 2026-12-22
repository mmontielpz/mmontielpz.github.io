import type { MetadataRoute } from "next";
import { execFileSync } from "node:child_process";
import { projects, researchPage } from "../content/projects";
import { site } from "../content/site";
import { markdownArticles } from "../content/writing";

export const dynamic = "force-static";

// The files whose changes change each page. Layout and style edits do not count.
function sources(route: string) {
  if (route.startsWith("/writing/mle-")) return [`../content${route.slice(0, -1)}.md`];
  if (route === "/") return ["app/page.tsx", "content/site.ts", "content/projects.ts"];
  if (route === "/experience/") return ["app/experience/page.tsx", "content/experience.ts", "content/publications.ts"];
  if (route === "/research/") return ["app/research/page.tsx", "content/publications.ts"];
  if (route === "/research/traffic-sign-detection/") return ["app/research/traffic-sign-detection", "content/traffic-sign-research.ts"];
  if (route === "/research/egenet/") return ["app/research/egenet", "content/egenet.ts"];
  if (route === "/research/jetseg/") return ["app/research/jetseg", "content/jetseg.ts"];
  if (route === "/work/autonomo-mini/") return ["content/autonomo-mini.ts"];
  if (route === "/work/vision-guided-pick-and-place/") return ["content/physical-ai.ts"];
  if (route.startsWith("/work/") && route !== "/work/") return ["content/projects.ts"];
  if (route === "/writing/ai-coding-agents-token-optimization/") return ["app/writing/ai-coding-agents-token-optimization", "content/aica005.ts"];
  if (route === "/writing/") return ["app/writing/page.tsx", "content/writing.ts"];
  return [`app${route}page.tsx`];
}

const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8" }).trim();

// A shallow clone would date every page to the latest commit, so give no date instead.
function lastModified(route: string) {
  if (git("rev-parse", "--is-shallow-repository") !== "false") return undefined;
  return git("log", "-1", "--format=%cs", "--", ...sources(route)) || undefined;
}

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
    "/card/",
    ...projects.filter((p) => !researchPage(p)).map((p) => `/work/${p.slug}/`),
    ...markdownArticles.map((a) => a.href),
  ];

  return staticRoutes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: lastModified(route),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
