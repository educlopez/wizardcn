"use client";
import { type CSSProperties, useEffect, useId, useRef } from "react";
import { useSpark } from "../spellwork-core/runtime";
export function SpellworkProgress({
	label,
	value,
	max = 100,
}: {
	label: string;
	value?: number;
	max?: number;
}) {
	const id = useId();
	const limit = Number.isFinite(max) && max > 0 ? max : 100;
	const amount =
		value === undefined || !Number.isFinite(value)
			? undefined
			: Math.max(0, Math.min(limit, value));
	const meter = useRef<HTMLDivElement>(null),
		cast = useSpark();
	const complete = amount === limit,
		wasComplete = useRef(complete);
	useEffect(() => {
		if (complete && !wasComplete.current)
			cast.current?.(meter.current, "lattice", { tone: "wax" });
		wasComplete.current = complete;
	}, [complete, cast]);
	return (
		<div className="spellwork-ui" style={{ width: "100%" }}>
			<div ref={meter} className="sw-progress">
				<div className="sw-progress-title">
					<label htmlFor={id}>{label}</label>
					{amount !== undefined && (
						<span>{Math.round((amount / limit) * 100)}%</span>
					)}
				</div>
				<span
					className="sw-tube"
					aria-hidden="true"
					data-pending={amount === undefined ? "" : undefined}
					data-empty={amount === 0 ? "" : undefined}
					data-full={complete ? "" : undefined}
				>
					<span className="sw-tube-bore">
						<span
							className="sw-tube-potion"
							style={
								{
									"--fill":
										amount === undefined ? 60 : (amount / limit) * 100,
								} as CSSProperties
							}
						>
							{[12, 34, 57, 78, 91].map((end, i) => (
								<span
									key={end}
									className="sw-tube-bubble"
									style={{
										insetInlineEnd: `${end * 0.55}%`,
										animationDelay: `${-i * 0.93}s`,
									}}
								/>
							))}
						</span>
					</span>
				</span>
				<progress id={id} value={amount} max={limit} />
			</div>
		</div>
	);
}
