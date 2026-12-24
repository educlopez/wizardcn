import { catalog, groups } from "../(site)/docs/catalog";
import { addCommand } from "../install";
import { absolute } from "../seo";
import { site, siteOrigin } from "../site";

export const dynamic = "force-static";

/** The catalog as plain text, for assistants that read the site. */
export function GET() {
	const text = [
		`# ${site.name}`,
		`> ${site.description}`,
		`Install one component at a time in a React project set up for shadcn: \`${addCommand("sealed-letter", siteOrigin)}\`. The registry index is ${absolute("/r/registry.json")}. Instructions for coding agents: \`npx skills add ${new URL(siteOrigin).host}\`.`,
		...groups.map((group) => [`## ${group}`, "", ...catalog.filter((entry) => entry.group === group).map((entry) => `- [${entry.title}](${absolute(entry.href)}): ${entry.description}`)].join("\n")),
		["## More", "", `- [Foundations](${absolute("/docs/foundations")}): materials, color, type and sizes`, `- [Blocks](${absolute("/blocks")}): dashboards, sidebars, login and signup`, `- [Charts](${absolute("/charts/area")}): area, bar, line, pie, radar and radial`, "- [Source](https://github.com/educlopez/wizardcn): MIT license"].join("\n"),
	];
	return new Response(text.join("\n\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
