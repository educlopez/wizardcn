import { readFile } from "node:fs/promises";
import { join } from "node:path";
import ts from "typescript";
import registry from "@/registry.json";
import { catalog } from "./(site)/docs/catalog";
import { addCommand } from "./install";
import { absolute } from "./seo";
import { site, siteOrigin } from "./site";

type Entry = (typeof catalog)[number];
type Item = { files: { target?: string }[]; dependencies?: string[]; registryDependencies?: string[] };

const block = (language: string, code: string) => `\`\`\`${language}\n${code.trim()}\n\`\`\``;
export const markdownPath = (slug: string) => `/docs/${slug}.md`;

/** What an agent has to know before it installs anything. */
export const setup = [
	"## Before you install",
	[
		"- The project needs React, TypeScript and a `components.json`. If there is none, run `npx shadcn@latest init` first.",
		"- Install only the components the screen needs. The command copies their source into the project.",
		"- Files land in `components/wizardcn/<item>/`, except Sealed Letter, which lands in `components/sealed-letter/`.",
		"- Components keep your shadcn theme. Their own variables start with `--wz-` and `--sw-`.",
		"- Read the copied files before you change them, and run the project's type check afterwards.",
	].join("\n"),
	`\`@wizardcn\` is in the shadcn registry directory, so the short name works without configuration. If an older project does not find it, use the full address: \`${siteOrigin}/r/<item>.json\`.`,
].join("\n\n");

/** The types a component declares and the props each exported component takes, read from its source. */
function propsOf(source: string) {
	const file = ts.createSourceFile("component.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
	const types: string[] = [];
	const components: string[] = [];
	for (const node of file.statements) {
		if (ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node)) types.push(node.getText(file));
		if (!ts.isFunctionDeclaration(node) || !node.name || !/^[A-Z]/.test(node.name.text)) continue;
		if (!node.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)) continue;
		const generics = node.typeParameters ? `<${node.typeParameters.map((entry) => entry.getText(file)).join(", ")}>` : "";
		const props = node.parameters[0]?.type?.getText(file);
		components.push(`function ${node.name.text}${generics}(${props ? `props: ${props}` : ""})`);
	}
	return [...types, ...components].join("\n\n");
}

/** One component as Markdown. The full version adds its source. */
export async function componentMarkdown(entry: Entry, { source: withSource = true, level = 1 } = {}) {
	const source = await readFile(join(process.cwd(), "registry/default", entry.source.replace("registry/default/", "")), "utf8");
	const item = registry.items.find(({ name }) => name === entry.name) as Item;
	const props = propsOf(source);
	const heading = (depth: number, text: string) => `${"#".repeat(level + depth)} ${text}`;
	const facts = [
		`- Page with a live preview: ${absolute(entry.href)}`,
		`- Registry JSON, with every file: ${absolute(`/r/${entry.name}.json`)}`,
		item.registryDependencies?.length && `- Also installs: ${item.registryDependencies.join(", ")}`,
		item.dependencies?.length && `- npm packages: ${item.dependencies.join(", ")}`,
	].filter(Boolean);
	return [
		heading(0, entry.title),
		entry.description,
		facts.join("\n"),
		heading(1, "Install"),
		block("sh", addCommand(entry.name, siteOrigin)),
		heading(1, "Usage"),
		block("tsx", entry.example),
		...(props ? [heading(1, "Props"), block("ts", props)] : []),
		...(withSource ? [heading(1, "Source"), block("tsx", source), `All components: ${absolute("/llms.txt")}`] : []),
	].join("\n\n");
}

export const intro = [`# ${site.name}`, `> ${site.description}`].join("\n\n");

export function markdown(text: string, type = "text/markdown", canonical?: string) {
	return new Response(`${text}\n`, {
		headers: { "Content-Type": `${type}; charset=utf-8`, ...(canonical && { Link: `<${absolute(canonical)}>; rel="canonical"` }) },
	});
}
