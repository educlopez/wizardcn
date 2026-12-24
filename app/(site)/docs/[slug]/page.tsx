import { readFile } from "node:fs/promises";
import { join } from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import registry from "@/registry.json";
import { SpellworkAccordion } from "@/registry/default/spellwork-accordion/spellwork-accordion";
import { SpellworkBreadcrumb } from "@/registry/default/spellwork-breadcrumb/spellwork-breadcrumb";
import { SpellworkCodeBlock } from "@/registry/default/spellwork-code-block/spellwork-code-block";
import { markdownPath } from "../../../agents";
import { addCommand } from "../../../install";
import { absolute, page, StructuredData } from "../../../seo";
import { siteOrigin } from "../../../site";
import { EffectPreview } from "../../effects/studio";
import { ChosenFamiliar } from "../../familiars/chosen";
import { catalog } from "../catalog";
import { Preview } from "../preview";
import { Spellbook } from "../spellbook";
import s from "../docs.module.css";

type Props = {
	params: Promise<{ slug: string }>;
};
export const dynamicParams = false;
export function generateStaticParams() {
	return catalog.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
	const { slug } = await params;
	const entry = catalog.find((c) => c.slug === slug);
	if (!entry) return {};
	return page({
		path: entry.href,
		title: `${entry.title} for React and shadcn/ui`,
		description: `${entry.description} Free React component, installed with the shadcn CLI.`,
		image: `/social/components/${slug}.jpg`,
		markdown: markdownPath(slug),
	});
}

/** What the CLI brings along: other pieces of the registry, and packages from npm. */
function needs(name: string) {
	const item = registry.items.find((entry) => entry.name === name) as
		| { files: unknown[]; dependencies?: string[]; registryDependencies?: string[] }
		| undefined;
	return {
		files: item?.files.length ?? 0,
		pieces: (item?.registryDependencies ?? []).map((entry) => entry.replace(/^@wizardcn\//, "").replace(/^.*\/r\/|\.json$/g, "")),
		packages: item?.dependencies ?? [],
	};
}

export default async function SpellworkComponent({ params }: Props) {
	const { slug } = await params;
	const index = catalog.findIndex((c) => c.slug === slug);
	const item = catalog[index];
	if (!item) notFound();
	const [prev, next] = [catalog[index - 1], catalog[index + 1]];
	const source = await readFile(join(process.cwd(), item.source), "utf8");
	const { files, pieces, packages } = needs(item.name);
	const effect = item.slug === "veil" || item.slug === "beam" || item.slug === "voice";
	return (
		<article className={s.page}>
			<StructuredData
				data={{
					"@context": "https://schema.org",
					"@type": "BreadcrumbList",
					itemListElement: [["Components", "/docs"], [item.title, item.href]].map(([name, path], at) => ({ "@type": "ListItem", position: at + 1, name, item: absolute(path) })),
				}}
			/>
			<header className={s.intro}>
				<SpellworkBreadcrumb
					items={[
						{ label: "Components", href: "/docs" },
						{ label: item.group, href: `/docs#${item.group.toLowerCase()}` },
						{ label: item.title, href: item.href },
					]}
				/>
				<h1>{item.title}</h1>
				<p className={s.description}>{item.description}</p>
			</header>
			<section id="preview" className={s.stage} aria-label="Preview">
				<div className={s.preview} data-preview="">
					{item.slug === "familiar" ? (
						<ChosenFamiliar />
					) : effect ? (
						<EffectPreview slug={item.slug as "veil" | "beam" | "voice"} initial="owl" />
					) : (
						<Preview key={item.slug} slug={item.slug} />
					)}
				</div>
			</section>
			<div className={s.reading}>
				<section id="install" aria-labelledby="install-title">
					<h2 id="install-title">Install</h2>
					<p>Run this in a project already set up for shadcn.</p>
					<SpellworkCodeBlock layout="command" code={addCommand(item.name, siteOrigin)} label="install command" />
				</section>
				<section id="usage" aria-labelledby="usage-title">
					<h2 id="usage-title">Usage</h2>
					<SpellworkCodeBlock code={item.example} label="usage example" />
				</section>
				<section id="source" aria-labelledby="source-title">
					<h2 id="source-title">Source</h2>
					<SpellworkAccordion
						items={[{ id: "component", label: item.source.split("/").pop() ?? "Component", content: <SpellworkCodeBlock code={source} label="component source" /> }]}
					/>
				</section>
			</div>
			<aside className={s.margin} aria-label="About this component">
				<nav aria-label="On this page">
					<a href="#install">Install</a>
					<a href="#usage">Usage</a>
					<a href="#source">Source</a>
				</nav>
				<dl>
					<div><dt>Copies</dt><dd>{files === 1 ? "1 file" : `${files} files`}</dd></div>
					{pieces.length > 0 && <div><dt>Brings</dt><dd>{pieces.join(", ")}</dd></div>}
					{packages.length > 0 && <div><dt>Packages</dt><dd>{packages.join(", ")}</dd></div>}
				</dl>
				<div className={s.elsewhere}>
					<a href={`https://github.com/educlopez/wizardcn/blob/main/${item.source}`}>View on GitHub</a>
					<a href={`/r/${item.name}.json`}>Registry JSON</a>
						<a href={markdownPath(item.slug)}>Markdown for agents</a>
				</div>
				<Spellbook number={index + 1} />
			</aside>
			<nav className={s.adjacent} aria-label="Adjacent components">
				{prev && <Link href={prev.href} rel="prev"><small>Previous</small>{prev.title}</Link>}
				{next && <Link href={next.href} rel="next"><small>Next</small>{next.title}</Link>}
			</nav>
		</article>
	);
}
