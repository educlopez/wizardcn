import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { catalog } from "../(site)/docs/catalog";
import { componentMarkdown, intro, markdown, setup } from "../agents";

export const dynamic = "force-static";

/** Every component in one file: install command, usage and props. */
export async function GET() {
	const skill = await readFile(join(process.cwd(), ".agents/skills/spellwork-design-system/SKILL.md"), "utf8");
	const rules = skill.replace(/^---\n[\s\S]*?\n---\n/, "").trim();
	const components = await Promise.all(catalog.map((entry) => componentMarkdown(entry, { source: false, level: 3 })));
	return markdown([intro, setup, "## How to compose a screen", rules, "## Components", ...components].join("\n\n"), "text/plain");
}
