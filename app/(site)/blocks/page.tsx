import { page } from "../../seo";
import { siteOrigin } from "../../site";
import { BlockGallery } from "./gallery";
import { readBlockSources } from "./sources";
import s from "../spellwork.module.css";

export const metadata = page({
	path: "/blocks",
	title: "Dashboard, sidebar and login blocks for shadcn/ui",
	description: "Ready-made React screens in brass, ink and glass: a dashboard, sidebars, login and signup forms. Preview each one and copy it with the shadcn CLI.",
});
export default async function BlocksPage() {
	const sources = await readBlockSources();
	return (
		<main className={s.wideMain} id="spellwork-content" tabIndex={-1}>
			<h1>Building blocks for real apps.</h1>
			<p className={s.lead}>
				Preview a block, try a narrower viewport, or inspect the registry files
				before installing it.
			</p>
			<BlockGallery sources={sources} origin={siteOrigin} />
		</main>
	);
}
