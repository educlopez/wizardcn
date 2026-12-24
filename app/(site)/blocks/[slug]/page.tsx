import Link from "next/link";
import { notFound } from "next/navigation";
import { page } from "../../../seo";
import { siteOrigin } from "../../../site";
import { blocks } from "../catalog";
import { BlockViewer } from "../gallery";
import { readBlockSources } from "../sources";
import s from "../../spellwork.module.css";

/** Login and signup share their layouts, so the title says which one it is. */
const named = ({ group, title }: (typeof blocks)[number]) => (group === "Login" || group === "Signup" ? `${group}: ${title.toLowerCase()}` : title);

export const dynamicParams = false;
export function generateStaticParams() {
	return blocks.map((block) => ({ slug: block.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const block = blocks.find((item) => item.id === slug);
	return block ? page({ path: `/blocks/${block.id}`, title: `${named(block)} block for shadcn/ui`, description: `${named(block)}. ${block.description} A free React block, installed with the shadcn CLI.` }) : {};
}
export default async function BlockPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const block = blocks.find((b) => b.id === slug);
	if (!block) notFound();
	const sources = await readBlockSources([block.item]);
	return (
		<main className={s.wideMain} id="spellwork-content" tabIndex={-1}>
			<Link href="/blocks">All blocks</Link>
			<BlockViewer
				heading="h1"
				block={block}
				files={sources[block.item] ?? []}
				origin={siteOrigin}
			/>
		</main>
	);
}
