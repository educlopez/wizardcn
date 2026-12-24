import { catalog, groups } from "../(site)/docs/catalog";
import { intro, markdown, markdownPath, setup } from "../agents";
import { addCommand } from "../install";
import { absolute } from "../seo";
import { siteOrigin } from "../site";

export const dynamic = "force-static";

/** The index for agents: how to install, and a Markdown page per component. */
export function GET() {
	const text = [
		intro,
		`Install a component with \`${addCommand("<item>", siteOrigin)}\`. The item is \`spellwork-<name>\`, or \`sealed-letter\`, \`owl-post\`, \`ink-map\` and \`potion-meter\` for the signature pieces. Each link below is a Markdown page with the exact command, a usage example, the props and the source.`,
		setup,
		...groups.map((group) => [`## ${group}`, "", ...catalog.filter((entry) => entry.group === group).map((entry) => `- [${entry.title}](${absolute(markdownPath(entry.slug))}): ${entry.description}`)].join("\n")),
		[
			"## Optional",
			"",
			`- [Everything in one file](${absolute("/llms-full.txt")}): commands, usage and props of all components`,
			`- [Registry index](${absolute("/r/registry.json")}): every installable item as JSON`,
			`- [Foundations](${absolute("/docs/foundations")}): materials, color, type and sizes`,
			`- [Blocks](${absolute("/blocks")}): dashboards, sidebars, login and signup`,
			`- [Charts](${absolute("/charts/area")}): area, bar, line, pie, radar and radial`,
			`- [Skills](${absolute("/skills")}): install with \`npx skills add ${new URL(siteOrigin).host}\``,
			"- [Source](https://github.com/educlopez/wizardcn): MIT license",
		].join("\n"),
	];
	return markdown(text.join("\n\n"), "text/plain");
}
