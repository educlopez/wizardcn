import { readFile, writeFile } from "node:fs/promises";
import ts from "typescript";

const root = new URL("../", import.meta.url);
const read = (file) => readFile(new URL(file, root), "utf8");
const { items } = JSON.parse(await read("registry.json"));
const registry = new Map(items.map((item) => [item.name, item]));
const groups = new Map();
const seen = new Set();
const exampleSources = ["catalog.ts", "catalog-more.ts", "catalog-final.ts"];

for (const file of exampleSources) {
	const path = "app/spellwork/docs/" + file;
	const source = ts.createSourceFile(file, await read(path), ts.ScriptTarget.Latest, true);
	const visit = (node) => {
		if (ts.isArrayLiteralExpression(node) && node.elements.length === 4 && node.elements.every(ts.isStringLiteral)) {
			const [slug, group, exports] = node.elements.map((part) => part.text);
			const name = group === "Signature" ? slug : "spellwork-" + slug;
			const item = registry.get(name);
			if (!item || seen.has(name)) throw new Error("Missing or repeated catalog item: " + name);
			seen.add(name);
			if (!groups.has(group)) groups.set(group, []);
			const line = source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1;
			const description = item.description?.replaceAll("|", "\\|") ?? "";
			groups.get(group).push(`| [${exports}](../../${item.files[0].path}) | ${description} | \`/spellwork/docs/${slug}\` · [Usage](../../${path}#L${line}) |`);
		}
		ts.forEachChild(node, visit);
	};
	visit(source);
}

for (const { name, type } of items) {
	if (name.startsWith("spellwork-") && type === "registry:component" && !seen.has(name)) {
		throw new Error("Component without catalog guidance: " + name);
	}
}

const contents = [
	"# Spellwork component inventory",
	"",
	"Generated from `registry.json` and the live catalog source. Do not edit rows: run `node scripts/document-spellwork-catalog.mjs` to refresh, or add `--check` to verify it. Props (including variants, sizes and defaults) are defined by the linked implementation.",
	"",
	`This inventory includes ${seen.size} catalog entries. [Foundations](../../app/spellwork/docs/system/page.tsx), [blocks](../../app/spellwork/blocks/page.tsx) and [chart families](../../app/spellwork/charts/page.tsx) have separate indexes.`,
	"",
	...Array.from(groups, ([group, rows]) => [
		"## " + group, "", "| Component source | Purpose | Live route and existing example |", "| --- | --- | --- |", ...rows, "",
	]).flat(),
].join("\n");

const output = new URL("docs/design/catalog.md", root);
if (process.argv.includes("--check")) {
	if (await read("docs/design/catalog.md") !== contents) throw new Error("Spellwork component inventory is out of sync");
	console.log(`Inventory verified: ${seen.size} catalog entries`);
} else {
	await writeFile(output, contents);
}
