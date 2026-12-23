"use client";
import { useId, type ReactElement } from "react";
import {
	Area,
	AreaChart,
	Bar,
	BarChart,
	CartesianGrid,
	Cell,
	Line,
	LineChart,
	Pie,
	PieChart,
	PolarAngleAxis,
	PolarGrid,
	PolarRadiusAxis,
	Radar,
	RadarChart,
	RadialBar,
	RadialBarChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import "../spellwork-core/generated/spellwork.css";

const colors = [
	"#dda25c", // brass
	"#56b3de", // moonwater
	"#7fbf9b", // verdigris
	"#c9504f", // wax
	"#ecd9ae", // parchment
	"#8197a6", // slate
];
type Point = Record<string, string | number | null>;
type Series = { key: string; label: string; color?: string };
export type SpellworkChartFamily =
	| "area"
	| "bar"
	| "line"
	| "pie"
	| "radar"
	| "radial";
export type SpellworkChartVariant =
	| "default"
	| "gradient"
	| "stacked"
	| "horizontal"
	| "step"
	| "donut";

export function SpellworkChartSuite({
	title,
	data,
	series,
	categoryKey = "label",
	family,
	variant = "default",
	height = 285,
	showTooltip = true,
}: {
	title: string;
	data: readonly Point[];
	series: readonly Series[];
	categoryKey?: string;
	family: SpellworkChartFamily;
	variant?: SpellworkChartVariant;
	height?: number;
	showTooltip?: boolean;
}) {
	const id = useId().replace(/:/g, "");
	const active = series.map((line, i) => ({
		...line,
		color: line.color ?? colors[i % colors.length],
	}));
	const paint = active[0]?.color ?? colors[0];
	const rows = data.map((point) =>
		Object.fromEntries(
			Object.entries(point).map(([key, value]) => [
				key,
				typeof value === "number" && !Number.isFinite(value) ? null : value,
			]),
		),
	) as Point[];
	const single = family === "pie" || family === "radial",
		keys = single ? active.slice(0, 1) : active;
	const points = rows.filter((point) =>
		keys.some((key) => typeof point[key.key] === "number"),
	);
	const stack = variant === "stacked" ? "spellwork" : undefined;
	const horizontal = variant === "horizontal";
	const tooltip = showTooltip ? (
		<Tooltip
			cursor={{ stroke: "#dfb78a", strokeOpacity: 0.45, fill: "#95b5c61a" }}
			contentStyle={{
				background: "#101b22",
				border: "1px solid #a9814d",
				borderRadius: 6,
				color: "#fff0dc",
				fontSize: 12,
			}}
			itemStyle={{ color: "#fff0dc" }}
			labelStyle={{ color: "#ffdfae", fontWeight: 650 }}
		/>
	) : null;
	const axis = {
		stroke: "#83949d",
		tick: { fill: "#cbd7de", fontSize: 11 },
		tickLine: false,
		axisLine: false,
	};
	const grid = (
		<CartesianGrid
			vertical={false}
			stroke="#526570"
			strokeDasharray="3 5"
			opacity={0.65}
		/>
	);
	const margin = { top: 9, right: 19, left: 0, bottom: 3 };
	let content: ReactElement | null = null;
	if (points.length && keys.length) {
		switch (family) {
			case "area":
				content = (
					<AreaChart data={points} margin={margin} accessibilityLayer>
						<defs>
							{keys.map((line, i) => (
								<linearGradient
									key={line.key}
									id={id + "ink" + i}
									x1="0"
									y1="0"
									x2="0"
									y2="1"
								>
									<stop
										offset="2%"
										stopColor={line.color}
										stopOpacity={variant === "gradient" ? 0.76 : 0.5}
									/>
									<stop
										offset="100%"
										stopColor={line.color}
										stopOpacity={0.04}
									/>
								</linearGradient>
							))}
						</defs>
						{grid}
						<XAxis {...axis} dataKey={categoryKey} />
						<YAxis {...axis} width={36} />
						{tooltip}
						{keys.map((line, i) => (
							<Area
								key={line.key}
								name={line.label}
								dataKey={line.key}
								stroke={line.color}
								strokeWidth={2}
								fill={`url(#${id}ink${i})`}
								stackId={stack}
								type={variant === "step" ? "step" : "monotone"}
								isAnimationActive={false}
							/>
						))}
					</AreaChart>
				);
				break;
			case "bar":
				content = (
					<BarChart
						data={points}
						margin={margin}
						layout={horizontal ? "vertical" : "horizontal"}
						accessibilityLayer
					>
						<CartesianGrid
							horizontal={!horizontal}
							vertical={horizontal}
							stroke="#526570"
							strokeDasharray="3 5"
							opacity={0.65}
						/>
						<XAxis
							{...axis}
							type={horizontal ? "number" : "category"}
							dataKey={horizontal ? undefined : categoryKey}
						/>
						<YAxis
							{...axis}
							type={horizontal ? "category" : "number"}
							dataKey={horizontal ? categoryKey : undefined}
							width={horizontal ? 65 : 36}
						/>
						{tooltip}
						<defs>
							{keys.map((line, i) => (
								<linearGradient key={line.key} id={id + "bar" + i} x1="0" y1="0" x2={horizontal ? "1" : "0"} y2={horizontal ? "0" : "1"}>
									<stop offset="0" stopColor={line.color} stopOpacity={horizontal ? 0.55 : 1} />
									<stop offset="1" stopColor={line.color} stopOpacity={horizontal ? 1 : 0.55} />
								</linearGradient>
							))}
						</defs>
						{keys.map((line, i) => (
							<Bar
								key={line.key}
								name={line.label}
								dataKey={line.key}
								fill={`url(#${id}bar${i})`}
								stroke={line.color}
								stackId={stack}
								radius={stack ? 0 : 3}
								isAnimationActive={false}
							/>
						))}
					</BarChart>
				);
				break;
			case "line":
				content = (
					<LineChart data={points} margin={margin} accessibilityLayer>
						{grid}
						<XAxis {...axis} dataKey={categoryKey} />
						<YAxis {...axis} width={36} />
						{tooltip}
						{keys.map((line, i) => (
							<Line
								key={line.key}
								name={line.label}
								dataKey={line.key}
								stroke={line.color}
								strokeWidth={2.2}
								strokeDasharray={i % 2 === 1 ? "5 3" : undefined}
								type={variant === "step" ? "step" : "monotone"}
								dot={false}
								activeDot={{ r: 5 }}
								isAnimationActive={false}
							/>
						))}
					</LineChart>
				);
				break;
			case "pie": {
				const slices = points.filter((point) => Number(point[keys[0].key]) > 0);
				if (!slices.length) break;
				content = (
					<PieChart accessibilityLayer>
						{tooltip}
						<Pie
							data={slices}
							nameKey={categoryKey}
							dataKey={keys[0].key}
							outerRadius="84%"
							innerRadius={variant === "donut" ? "53%" : 0}
							stroke="#1a272f"
							strokeWidth={2}
							isAnimationActive={false}
						>
							{slices.map((_, i) => (
								<Cell key={i} fill={colors[i % colors.length]} />
							))}
						</Pie>
					</PieChart>
				);
				break;
			}
			case "radar":
				content = (
					<RadarChart data={points} outerRadius="72%" accessibilityLayer>
						<PolarGrid stroke="#697e8a" />
						<PolarAngleAxis
							dataKey={categoryKey}
							tick={{ fill: "#cbd9e2", fontSize: 11 }}
						/>
						<PolarRadiusAxis tick={false} axisLine={false} domain={[0, "dataMax"]} />
						{tooltip}
						{keys.map((line) => (
							<Radar
								key={line.key}
								name={line.label}
								dataKey={line.key}
								fill={line.color}
								stroke={line.color}
								fillOpacity={0.18}
								strokeWidth={2}
								isAnimationActive={false}
							/>
						))}
					</RadarChart>
				);
				break;
			case "radial": {
				const spokes = points
					.map((point, i) => ({ ...point, fill: colors[i % colors.length] }))
					.filter(
						(point) => Number(point[keys[0].key as keyof typeof point]) > 0,
					);
				if (!spokes.length) break;
				const max = Math.max(
					1,
					...points.map((point) => Number(point[keys[0].key])),
				);
				content = (
					<RadialBarChart
						data={spokes}
						innerRadius="22%"
						outerRadius="89%"
						startAngle={90}
						endAngle={-270}
						accessibilityLayer
					>
						<PolarAngleAxis type="number" domain={[0, max]} tick={false} />
						{tooltip}
						<RadialBar
							name={keys[0].label}
							dataKey={keys[0].key}
							cornerRadius={4}
							background={{ fill: "#30414c" }}
							isAnimationActive={false}
						/>
					</RadialBarChart>
				);
				break;
			}
		}
	}
	return (
		<div className="spellwork-ui">
			<figure className="sw-spectrum" aria-labelledby={id}>
				<figcaption className="sw-title" id={id}>
					{title}
				</figcaption>
				{content ? (
					<div
						className="sw-spectrum-plot"
						style={{ height: Math.max(160, height) }}
					>
						<ResponsiveContainer width="100%" height="100%">
							{content}
						</ResponsiveContainer>
					</div>
				) : (
					<p>No chart data.</p>
				)}
				{content && (
					<ul className="sw-spectrum-legend" aria-label="Legend">
						{single
							? points
									.filter((point) => Number(point[keys[0].key]) > 0)
									.map((row, i) => (
										<li key={i}>
											<span style={{ background: colors[i % colors.length] }} />
											{row[categoryKey]}
										</li>
									))
							: keys.map((line) => (
									<li key={line.key}>
										<span style={{ background: line.color || paint }} />
										{line.label}
									</li>
								))}
					</ul>
				)}
				{content && (
					<details className="sw-spectrum-data">
						<summary>Data table</summary>
						<table>
							<caption className="sw-only">{title}</caption>
							<thead>
								<tr>
									<th scope="col">Category</th>
									{keys.map((line) => (
										<th key={line.key} scope="col">
											{line.label}
										</th>
									))}
								</tr>
							</thead>
							<tbody>
								{points.map((row, i) => (
									<tr key={i}>
										<th scope="row">{row[categoryKey]}</th>
										{keys.map((line) => (
											<td key={line.key}>{row[line.key] ?? "—"}</td>
										))}
									</tr>
								))}
							</tbody>
						</table>
					</details>
				)}
			</figure>
		</div>
	);
}
