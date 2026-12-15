import type { Metadata, ResolvingMetadata } from "next";
import { siteOrigin } from "./site";
import { FolioGallery } from "./spellwork/folio-gallery";
import { FolioChapters, FolioClosing } from "./spellwork/folio-chapters";
import { FolioMotionProvider } from "./spellwork/folio-motion";
import { FolioFooter } from "./spellwork/folio-footer";
import { FolioAtmosphere } from "./spellwork/folio-atmosphere";
import SpellworkShell from "./spellwork/shell";
import s from "./spellwork/folio-home.module.css";

const title = "Wizardcn — Familiar components. Unfamiliar magic.";
const description = "Install React components, application blocks and charts with the shadcn CLI. Try the controls, with or without the spellcraft effects.";

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
	const defaults = await parent;
	return {
		title,
		description,
		alternates: { canonical: "/" },
		openGraph: { ...defaults.openGraph, title, description, url: "/", siteName: "Wizardcn", type: "website" },
		twitter: { ...defaults.twitter, title, description, card: "summary_large_image" },
	};
}

export default function WizardcnHome() {
	return (
		<SpellworkShell>
			<main className={s.home} data-wizardcn-home="" id="spellwork-content" tabIndex={-1}>
				<FolioMotionProvider>
					<FolioAtmosphere />
					<FolioGallery />
					<FolioChapters origin={siteOrigin} />
					<FolioClosing />
					<FolioFooter />
				</FolioMotionProvider>
			</main>
		</SpellworkShell>
	);
}
