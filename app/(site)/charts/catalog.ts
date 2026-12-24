import type {
	SpellworkChartFamily,
	SpellworkChartVariant,
} from "@/registry/default/spellwork-chart-suite/spellwork-chart-suite";
export const families = [
	["area", "Area"],
	["bar", "Bar"],
	["line", "Line"],
	["pie", "Pie"],
	["radar", "Radar"],
	["radial", "Radial"],
	["tooltip", "Tooltips"],
] as const;
export type ChartPage = (typeof families)[number][0];
type Recipe = {
	id: string;
	title: string;
	description: string;
	family: SpellworkChartFamily;
	variant?: SpellworkChartVariant;
	single?: boolean;
	interactive?: boolean;
	tooltip?: boolean;
};
export const recipes: Record<ChartPage, Recipe[]> = {
	area: [
		{
			id: "area-activity",
			title: "Archive activity",
			description: "A responsive two-series time window.",
			family: "area",
			variant: "gradient",
			interactive: true,
		},
		{
			id: "area-stacked",
			title: "Stacked reports",
			description:
				"See how reviewed and filed reports contribute to the total.",
			family: "area",
			variant: "stacked",
		},
		{
			id: "area-step",
			title: "Cumulative steps",
			description:
				"Use a step line when the underlying event changes in discrete jumps.",
			family: "area",
			variant: "step",
			single: true,
		},
	],
	bar: [
		{
			id: "bar-grouped",
			title: "Volumes per cabinet",
			description: "Compare two series side by side.",
			family: "bar",
		},
		{
			id: "bar-stacked",
			title: "Stacked volumes",
			description: "Compare the total and the individual contributions.",
			family: "bar",
			variant: "stacked",
		},
		{
			id: "bar-horizontal",
			title: "Cabinet ranking",
			description: "Give category labels extra room with a horizontal layout.",
			family: "bar",
			variant: "horizontal",
			single: true,
		},
	],
	line: [
		{
			id: "line-trend",
			title: "Intake and review",
			description:
				"Solid and dashed lines distinguish the two series without relying on colour.",
			family: "line",
		},
		{
			id: "line-step",
			title: "Checkpoint review",
			description: "Compare values across discrete changes.",
			family: "line",
			variant: "step",
			single: true,
		},
	],
	pie: [
		{
			id: "pie-share",
			title: "Expedition share",
			description: "Show how reports are distributed across cabinets.",
			family: "pie",
			single: true,
		},
		{
			id: "pie-donut",
			title: "Cabinet distribution",
			description:
				"An open centre leaves more visual room around the segments.",
			family: "pie",
			variant: "donut",
			single: true,
		},
	],
	radar: [
		{
			id: "radar-coverage",
			title: "Coverage across the archive",
			description: "Compare two profiles on the same set of dimensions.",
			family: "radar",
		},
		{
			id: "radar-overview",
			title: "Survey profile",
			description: "One shape summarises the coverage of a survey.",
			family: "radar",
			single: true,
		},
	],
	radial: [
		{
			id: "radial-progress",
			title: "Archive completion",
			description: "Concentric progress tracks compare archive stages.",
			family: "radial",
			single: true,
		},
	],
	tooltip: [
		{
			id: "tooltip-detail",
			title: "Compare precise values",
			description: "Hover a point, or focus the chart and use the arrow keys.",
			family: "line",
			tooltip: true,
		},
		{
			id: "tooltip-quiet",
			title: "A chart without tooltips",
			description:
				"A calmer overview for narrow cards. Exact values remain in the data table.",
			family: "bar",
			tooltip: false,
		},
	],
};
