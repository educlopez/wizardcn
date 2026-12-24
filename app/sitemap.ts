import type { MetadataRoute } from "next";
import { blocks } from "./(site)/blocks/catalog";
import { families } from "./(site)/charts/catalog";
import { catalog } from "./(site)/docs/catalog";
import { absolute } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		"/",
		"/docs",
		...catalog.map((entry) => entry.href),
		"/docs/foundations",
		"/docs/coverage",
		"/blocks",
		...blocks.map((block) => `/blocks/${block.id}`),
		...families.map(([family]) => `/charts/${family}`),
		"/skills",
	].map((path) => ({ url: absolute(path) }));
}
