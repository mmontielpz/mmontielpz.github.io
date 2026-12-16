import type { MetadataRoute } from "next";
import { site } from "../content/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    // The project sites are built separately and publish their own sitemaps.
    sitemap: ["/sitemap.xml", ...["kuwaken", "karasu", "tako", "jack"].map((name) => `/${name}/sitemap-index.xml`)].map(
      (path) => `${site.url}${path}`,
    ),
  };
}
