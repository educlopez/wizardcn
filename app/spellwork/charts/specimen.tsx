"use client";
import { useRef, useState } from "react";
import { SpellworkChartSuite } from "@/registry/default/spellwork-chart-suite/spellwork-chart-suite";
import { SpellworkToggleGroup } from "@/registry/default/spellwork-toggle-group/spellwork-toggle-group";
import { SpellworkTabs } from "@/registry/default/spellwork-tabs/spellwork-tabs";
import { SpellworkCodeBlock } from "@/registry/default/spellwork-code-block/spellwork-code-block";
import { useSpark } from "@/registry/default/spellwork-core/runtime";
import type { ChartPage, recipes } from "./catalog";
import s from "./charts.module.css";

const history = [
	{ label: "Jan", reviewed: 19, filed: 11 },
	{ label: "Feb", reviewed: 32, filed: 21 },
	{ label: "Mar", reviewed: 27, filed: 19 },
	{ label: "Apr", reviewed: 43, filed: 31 },
	{ label: "May", reviewed: 38, filed: 29 },
	{ label: "Jun", reviewed: 61, filed: 44 },
	{ label: "Jul", reviewed: 54, filed: 40 },
	{ label: "Aug", reviewed: 49, filed: 39 },
	{ label: "Sep", reviewed: 67, filed: 53 },
];
const cabinets = [
	{ label: "North", reviewed: 27, filed: 19 },
	{ label: "West", reviewed: 48, filed: 31 },
	{ label: "South", reviewed: 34, filed: 24 },
	{ label: "East", reviewed: 19, filed: 12 },
	{ label: "Annex", reviewed: 61, filed: 51 },
];
const milestones = [
	{ label: "Surveyed", reviewed: 100 },
	{ label: "Reviewed", reviewed: 72 },
	{ label: "Filed", reviewed: 43 },
];
const series = [
	{ key: "reviewed", label: "Reviewed" },
	{ key: "filed", label: "Filed" },
];

export function ChartSpecimen({
	recipe,
}: {
	recipe: (typeof recipes)[ChartPage][number];
}) {
	const [range, setRange] = useState("all");
	const cast = useSpark(),
		scope = useRef<HTMLDivElement>(null);
	const data =
		recipe.family === "radial"
			? milestones
			: ["area", "line"].includes(recipe.family)
				? history.slice(range === "recent" ? -4 : 0)
				: cabinets;
	const lines = recipe.single ? series.slice(0, 1) : series;
	const snippet = `import { SpellworkChartSuite } from "@/components/wizardcn/spellwork-chart-suite/spellwork-chart-suite";\n\nconst data = ${JSON.stringify(data, null, 2)};\n\n<SpellworkChartSuite\n  title=${JSON.stringify(recipe.title)}\n  family="${recipe.family}"${recipe.variant ? '\n  variant="' + recipe.variant + '"' : ""}\n  data={data}\n  series={${JSON.stringify(lines)}}${recipe.tooltip === false ? "\n  showTooltip={false}" : ""}\n/>;`;
	return (
		<article className={s.card} id={recipe.id}>
			<h2>{recipe.title}</h2>
			<p>{recipe.description}</p>
			<SpellworkTabs
				variant="ink"
				label={recipe.title + " views"}
				tabs={[
					{
						value: "preview",
						label: "Preview",
						content: (
							<div className={s.plot}>
								{recipe.interactive && (
									<div className={s.range} ref={scope}>
										<SpellworkToggleGroup
											label="Date window"
											value={[range]}
											items={[
												{ value: "all", label: "All months" },
												{ value: "recent", label: "Last 4 months" },
											]}
											onValueChange={(value) => {
												const next = value[0] ?? "all";
												if (next === range) return;
												setRange(next);
												cast.current?.(scope.current, "trace", {
													tone: "prism",
												});
											}}
										/>
									</div>
								)}
								<SpellworkChartSuite
									title={recipe.title}
									data={data}
									series={lines}
									family={recipe.family}
									variant={recipe.variant}
									showTooltip={recipe.tooltip}
								/>
							</div>
						),
					},
					{
						value: "code",
						label: "Code",
						content: (
							<SpellworkCodeBlock
								code={snippet}
								label={recipe.id + ".tsx"}
								compact
							/>
						),
					},
				]}
			/>
		</article>
	);
}
