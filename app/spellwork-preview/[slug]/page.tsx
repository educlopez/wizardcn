import { notFound } from "next/navigation";
import { blocks } from "../../spellwork/blocks/catalog";
import { BlockStudy } from "../../spellwork/blocks/studies";
import "@/registry/default/spellwork-foundations/spellwork-foundations.css";
import s from "./preview.module.css";

export const dynamicParams = false;
export function generateStaticParams() {
	return blocks.map((block) => ({ slug: block.id }));
}
export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	return {
		robots: { index: false },
		title:
			(blocks.find((block) => block.id === slug)?.title ?? "Block") +
			" · Spellwork Preview",
	};
}
export default async function IsolatedBlock({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const block = blocks.find((block) => block.id === slug);
	if (!block) notFound();
	return (
		<main
			className={`${s.preview} sw-foundation sw-doc-surface`}
			aria-label={block.title}
		>
			<BlockStudy id={slug} hrefBase="/spellwork-preview" />
		</main>
	);
}
