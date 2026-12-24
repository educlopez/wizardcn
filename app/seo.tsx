import type { Metadata } from "next";
import { site, siteOrigin } from "./site";

/** Title, description, canonical address and link preview of one page. A page without its own image uses the site's. */
export function page({ path, title, description, image, markdown }: { path: string; title: string; description: string; image?: string; markdown?: string }): Metadata {
	const full = `${title} · ${site.name}`;
	const images = [{ url: image ?? site.image, width: 1200, height: 630, alt: image ? `${title}, a ${site.name} component` : site.imageAlt }];
	return {
		title: full,
		description,
		alternates: { canonical: path, ...(markdown && { types: { "text/markdown": markdown } }) },
		openGraph: { title: full, description, url: path, type: "website", siteName: site.name, images },
		twitter: { card: "summary_large_image", title: full, description, images },
	};
}

/** Structured data for search engines. */
export function StructuredData({ data }: { data: object }) {
	return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const absolute = (path: string) => new URL(path, siteOrigin).href;
