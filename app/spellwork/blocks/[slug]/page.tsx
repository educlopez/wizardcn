import Link from "next/link";
import { notFound } from "next/navigation";
import { siteOrigin } from "../../../site";
import { blocks } from "../catalog";
import { BlockViewer } from "../gallery";
import { readBlockSources } from "../sources";
import s from "../../spellwork.module.css";

export const dynamicParams = false;
export function generateStaticParams() {
	return blocks.map((block) => ({ slug: block.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const block = blocks.find((item) => item.id === slug);
	return block ? { title: `${block.title} · Wizardcn Blocks`, description: block.description } : {};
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
			<Link href="/spellwork/blocks">All blocks</Link>
			<p className={s.lead}>{block.description}</p>
			<BlockViewer
				block={block}
				files={sources[block.item] ?? []}
				origin={siteOrigin}
			/>
		</main>
	);
}
