import type { MetadataRoute } from "next";
import { absolute } from "./seo";

/**
 * Search engines skip the registry JSON and the Markdown twins of the docs:
 * the HTML pages already hold the same content. Everyone else, coding agents
 * included, can read both.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["Googlebot", "Bingbot"], allow: "/", disallow: ["/r/", "/*.md$", "/*.md?"] },
    ],
    sitemap: absolute("/sitemap.xml"),
  };
}
