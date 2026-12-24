import type { NextConfig } from "next";

const config: NextConfig = {
	// The pages used to live under /spellwork. Its images still do.
	redirects: async () => [
		{ source: "/spellwork", destination: "/", permanent: true },
		{ source: "/spellwork/docs/system", destination: "/docs/foundations", permanent: true },
		{ source: "/spellwork/:section(docs|blocks|charts|skills)/:path*", destination: "/:section/:path*", permanent: true },
		{ source: "/components", destination: "/docs", permanent: true },
	],
	// Agents get Markdown: at /docs/<slug>.md, or at the page's own address when they ask for text/markdown.
	rewrites: async () => {
		const has = [{ type: "header" as const, key: "accept", value: "(.*)text/markdown(.*)" }];
		return {
			beforeFiles: [
				{ source: "/docs/:slug.md", destination: "/markdown/:slug" },
				{ source: "/docs/:slug((?!foundations$|coverage$)[a-z0-9-]+)", has, destination: "/markdown/:slug" },
				{ source: "/", has, destination: "/llms.txt" },
				{ source: "/docs", has, destination: "/llms.txt" },
			],
			afterFiles: [],
			fallback: [],
		};
	},
};

export default config;
