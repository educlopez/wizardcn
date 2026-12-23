import type { Metadata, ResolvingMetadata } from "next";
import { site, siteOrigin } from "./site";
import { FolioAtmosphere } from "./spellwork/folio-atmosphere";
import { InkEdges } from "./spellwork/ink-edge";
import { FolioFooter } from "./spellwork/folio-footer";
import { FolioMotionProvider } from "./spellwork/folio-motion";
import SpellworkShell from "./spellwork/shell";
import { Cabinet } from "./spellwork/home/cabinet";
import { Everyday } from "./spellwork/home/everyday";
import { Hero } from "./spellwork/home/hero";
import { InlineSpellbook } from "./spellwork/home/inline-spellbook";
import { Heading } from "./spellwork/home/heading";
import { UnfoldingMap } from "./spellwork/home/unfolding-map";
import { SmoothScroll } from "./spellwork/smooth-scroll";
import s from "./spellwork/home/home.module.css";

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
	const defaults = await parent;
	return {
		alternates: { canonical: "/" },
		openGraph: { ...defaults.openGraph, url: "/" },
	};
}

export default function WizardcnHome() {
	return (
		<SpellworkShell>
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
						<Heading id="book-heading" title="The whole library, bound." note="Drag a corner to turn the page. Every specimen on the right is live." />
						<InlineSpellbook />
					</section>
					<Cabinet />
					<Everyday origin={siteOrigin} />
					<FolioFooter />
				</FolioMotionProvider>
			</main>
		</SpellworkShell>
	);
}
