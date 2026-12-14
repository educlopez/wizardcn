import { readFile } from "node:fs/promises";
import { join } from "node:path";
import registry from "@/registry.json";
import { blocks } from "./catalog";

export type BlockFile = { name: string; code: string };
export type BlockSources = Record<string, BlockFile[]>;
const assembledFiles: Record<string, string[]> = {
	"spellwork-dashboard-block": [
		"spellwork-sidebar-block",
		"spellwork-chart-suite",
		"spellwork-report-ledger",
	],
};
export async function readBlockSources(
	items = blocks.map((block) => block.item),
): Promise<BlockSources> {
	const found = new Set(items);
	return Object.fromEntries(
		await Promise.all(
			registry.items
				.filter((item) => found.has(item.name))
				.map(async (item) => [
					item.name,
					await Promise.all(
						[
							item,
							...(assembledFiles[item.name] ?? []).flatMap((name) =>
								registry.items.filter((dependency) => dependency.name === name),
							),
						]
							.flatMap((entry) => entry.files)
							.filter((file) => file.path.endsWith(".tsx"))
							.map(async (file) => ({
								name: file.path.split("/").pop() ?? file.path,
								code: await readFile(join(process.cwd(), file.path), "utf8"),
							})),
					),
				]),
		),
	);
}
