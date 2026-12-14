import { Spellbook } from "../spellbook";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { siteOrigin } from "../../../site";
import { catalog } from "../catalog";
import { SpellworkCodeBlock } from "@/registry/default/spellwork-code-block/spellwork-code-block";
import { SpellworkAccordion } from "@/registry/default/spellwork-accordion/spellwork-accordion";
import { SpellworkTabs } from "@/registry/default/spellwork-tabs/spellwork-tabs";
import { SpellworkBreadcrumb } from "@/registry/default/spellwork-breadcrumb/spellwork-breadcrumb";
import { SpellworkSheet } from "@/registry/default/spellwork-sheet/spellwork-sheet";
import { Preview } from "../preview";
import { EffectPreview } from "../../effects/studio";
import { getFamiliarKind } from "../../familiars/selection";
import s from "../docs.module.css";

type Props = {
	params: Promise<{ slug: string }>;
	searchParams: Promise<{ familiar?: string | string[] }>;
};
export const dynamicParams = false;
export function generateStaticParams() {
	return catalog.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
	const { slug } = await params;
	const entry = catalog.find((c) => c.slug === slug);
	return {
		title: (entry?.title ?? "Components") + " · Spellwork",
		description: entry?.description,
	};
}

export default async function SpellworkComponent({
	params,
	searchParams,
}: Props) {
	const { slug } = await params;
	const idx = catalog.findIndex((c) => c.slug === slug);
	const item = catalog[idx];
	if (!item) notFound();
	const [prev, next] = [catalog[idx - 1], catalog[idx + 1]];
	const endpoint = siteOrigin + "/r/" + item.name + ".json";
	const source = await readFile(join(process.cwd(), item.source), "utf8");
	return (
		<>
			<Spellbook
				prev={prev && { href: prev.href, title: prev.title }}
				next={next && { href: next.href, title: next.title }}
				number={idx + 1}
				crumb={
					<SpellworkBreadcrumb
						items={[
							{ label: "Components", href: "/spellwork/docs" },
							{ label: item.title, href: item.href },
						]}
					/>
				}
				intro={
					<>
						<h1>{item.title}</h1>
						<p data-entry="" className={s.description}>
							{item.description}
						</p>
					</>
				}
				preview={
					<section id="preview" aria-labelledby="preview-title">
						<h2 id="preview-title">Preview</h2>
						<div className={s.preview} data-preview="">
							{item.slug === "veil" ||
							item.slug === "beam" ||
							item.slug === "voice" ||
							item.slug === "familiar" ? (
								<EffectPreview
									slug={item.slug}
									initial={
										item.slug === "familiar"
											? getFamiliarKind((await searchParams).familiar)
											: "owl"
									}
								/>
							) : (
								<Preview key={item.slug} slug={item.slug} />
							)}
						</div>
					</section>
				}
				install={
					<SpellworkSheet
						openLabel="Install & code"
						closeLabel="Close guide"
						title={item.title + " guide"}
						description="Install the component, copy an example or inspect the source."
					>
						<SpellworkTabs
							label="Documentation examples"
							variant="ink"
							tabs={[
								{
									value: "install",
									label: "Install",
									content: (
										<div className={s.installGuide}>
											<p>
												Run this from a project already configured for shadcn.
											</p>
											<SpellworkCodeBlock
												layout="command"
												code={`npx shadcn@latest add "${endpoint}"`}
												label="install command"
											/>
											<a className={s.json} href={"/r/" + item.name + ".json"}>
												View registry JSON
											</a>
										</div>
									),
								},
								{
									value: "example",
									label: "Example",
									content: (
										<SpellworkCodeBlock
											code={item.example}
											label="usage example"
										/>
									),
								},
								{
									value: "source",
									label: "Source",
									content: (
										<SpellworkAccordion
											items={[
												{
													id: "component",
													label: "View component source",
													content: (
														<SpellworkCodeBlock
															code={source}
															label="component source"
														/>
													),
												},
											]}
										/>
									),
								},
							]}
						/>
					</SpellworkSheet>
				}
			/>
		</>
	);
}
