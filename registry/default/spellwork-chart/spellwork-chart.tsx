import { useId } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkChart({
	title,
	series,
}: {
	title: string;
	series: readonly { label: string; value: number }[];
}) {
	const id = useId(),
		items = series.filter((item) => Number.isFinite(item.value)),
		max = Math.max(1, ...items.map((i) => Math.abs(i.value)));
	return (
		<div className="spellwork-ui" style={{ width: "100%" }}>
			<figure className="sw-chart" aria-labelledby={id}>
				<figcaption className="sw-title" id={id}>
					{title}
				</figcaption>
				<ul>
					{items.map((item, index) => (
						<li key={item.label + "-" + index}>
							<span>{item.label}</span>
							<span className="sw-chart-track" aria-hidden="true">
								<span
									style={{ width: (Math.abs(item.value) / max) * 100 + "%" }}
									data-negative={item.value < 0 || undefined}
								/>
							</span>
							<strong>{item.value}</strong>
						</li>
					))}
				</ul>
			</figure>
		</div>
	);
}
