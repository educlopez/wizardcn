import Link from "next/link";
import { notFound } from "next/navigation";
import { SpellworkCodeBlock } from "@/registry/default/spellwork-code-block/spellwork-code-block";
import { addCommand } from "../../../install";
import { siteOrigin } from "../../../site";
import { families, recipes } from "../catalog";
import { ChartSpecimen } from "../specimen";
import shell from "../../spellwork.module.css";
import s from "../charts.module.css";

export const dynamicParams = false;
export function generateStaticParams() {
	return families.map(([family]) => ({ family }));
}
export async function generateMetadata({ params }: { params: Promise<{ family: string }> }) {
	const { family } = await params;
	const current = families.find(([id]) => id === family);
	if (!current) return {};
	const title = family === "tooltip" ? current[1] : `${current[1]} charts`;
	return {
		title: `${title} · Wizardcn`,
		description: recipes[current[0]].map((recipe) => recipe.title).join(" · "),
	};
}
export default async function ChartGallery({
	params,
}: {
	params: Promise<{ family: string }>;
}) {
	const { family } = await params;
	const current = families.find(([id]) => id === family);
	if (!current) notFound();
	return (
		<main className={shell.wideMain} id="spellwork-content" tabIndex={-1}>
			<p className={shell.kicker}>Data visualisation</p>
			<h1>
				{current[1]}
				{family === "tooltip" ? "" : " charts"}
			</h1>
			<p className={shell.lead}>
				Charts in brass, moonwater and verdigris, with labelled axes and a data
				table under each one.
			</p>
			<div className={s.command}>
				<SpellworkCodeBlock
					language="bash"
					label="install chart suite"
					layout="command"
					code={addCommand("spellwork-chart-suite", siteOrigin)}
				/>
			</div>
			<nav className={s.families} aria-label="Chart families">
				{families.map(([id, label]) => (
					<Link
						aria-current={id === family ? "page" : undefined}
						key={id}
						href={"/spellwork/charts/" + id}
					>
						{label}
					</Link>
				))}
			</nav>
			<div className={s.grid}>
				{recipes[current[0]].map((recipe) => (
					<ChartSpecimen key={recipe.id} recipe={recipe} />
				))}
			</div>
		</main>
	);
}
