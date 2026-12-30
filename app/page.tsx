import type { Metadata, ResolvingMetadata } from "next";
import { StructuredData } from "./seo";
import { getProjects } from "./projects";
import { site, siteOrigin } from "./site";
import { FolioAtmosphere } from "./(site)/folio-atmosphere";
import { InkEdges } from "./(site)/ink-edge";
import { FolioFooter } from "./(site)/folio-footer";
import { FolioMotionProvider } from "./(site)/folio-motion";
import SpellworkShell from "./(site)/shell";
import { Cabinet } from "./(site)/home/cabinet";
import { WandShop } from "./(site)/home/wand-shop";
import { Hero } from "./(site)/home/hero";
import { InlineSpellbook } from "./(site)/home/inline-spellbook";
import { Heading } from "./(site)/home/heading";
import { UnfoldingMap } from "./(site)/home/unfolding-map";
import { SmoothScroll } from "./(site)/smooth-scroll";
import s from "./(site)/home/home.module.css";

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
	const defaults = await parent;
	return {
		alternates: { canonical: "/" },
		openGraph: { ...defaults.openGraph, url: "/" },
	};
}

export default async function WizardcnHome() {
	const projects = await getProjects();
	return (
		<SpellworkShell>
			<StructuredData
				data={{
					"@context": "https://schema.org",
					"@graph": [
						{ "@type": "WebSite", name: site.name, url: siteOrigin, description: site.description },
						{
							"@type": "SoftwareSourceCode",
							name: site.name,
							description: site.description,
							url: siteOrigin,
							codeRepository: "https://github.com/educlopez/wizardcn",
							programmingLanguage: "TypeScript",
							runtimePlatform: "React",
							license: "https://opensource.org/license/mit",
							author: { "@type": "Person", name: "Eduardo Calvo", url: "https://educalvolopez.com" },
						},
					],
				}}
			/>
			<main className={s.home} aria-label={site.name} data-wizardcn-home="" id="spellwork-content" tabIndex={-1}>
				<FolioMotionProvider>
					<SmoothScroll />
					<FolioAtmosphere />
					<Hero origin={siteOrigin} />
					<section className={s.map} id="map" aria-labelledby="map-heading" data-folio-surface="paper">
						<InkEdges seed={3} />
						<Heading id="map-heading" title="Every room holds a component." note="Follow the footsteps, or pick a door. The map is one of the components too." />
						<UnfoldingMap />
					</section>
					<section className={s.book} id="spellbook" aria-labelledby="book-heading" data-folio-surface="ink">
						<Heading id="book-heading" title="The whole library, bound." note="Drag a corner to turn the page. Every specimen is live." />
						<InlineSpellbook />
					</section>
					<Cabinet />
					<WandShop />
					<FolioFooter projects={projects} />
				</FolioMotionProvider>
			</main>
		</SpellworkShell>
	);
}
