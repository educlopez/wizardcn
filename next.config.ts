import type { NextConfig } from "next";

const config: NextConfig = {
	// The pages used to live under /spellwork. Its images still do.
	redirects: async () => [
		{ source: "/spellwork", destination: "/", permanent: true },
		{ source: "/spellwork/docs/system", destination: "/docs/foundations", permanent: true },
		{ source: "/spellwork/:section(docs|blocks|charts|skills)/:path*", destination: "/:section/:path*", permanent: true },
		{ source: "/components", destination: "/docs", permanent: true },
	],
};

export default config;
