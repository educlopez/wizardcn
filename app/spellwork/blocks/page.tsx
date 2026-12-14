import { siteOrigin } from "../../site";
import { BlockGallery } from "./gallery";
import { readBlockSources } from "./sources";
import s from "../spellwork.module.css";

export const metadata = { title: "Blocks · Spellwork" };
export default async function BlocksPage() {
	const sources = await readBlockSources();
	return (
		<main className={s.wideMain} id="spellwork-content" tabIndex={-1}>
			<p className={s.kicker}>Pattern library</p>
			<h1>Building blocks for real apps.</h1>
			<p className={s.lead}>
				Preview a block, try a narrower viewport, or inspect the registry files
				before installing it.
			</p>
			<BlockGallery sources={sources} origin={siteOrigin} />
		</main>
	);
}
