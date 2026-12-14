import "../spellwork-core/generated/spellwork.css";
export function SpellworkTrace({
	label = "Execution trace",
	steps,
}: {
	label?: string;
	steps: readonly {
		id: string;
		title: string;
		status: "done" | "running" | "failed" | "waiting";
		detail?: string;
	}[];
}) {
	return (
		<div className="spellwork-ui">
			<ol className="sw-trace" aria-label={label}>
				{steps.map((s) => (
					<li key={s.id} data-status={s.status}>
						<div>
							<strong>{s.title}</strong>
							<span>{s.status}</span>
						</div>
						{s.detail && <p className="sw-muted">{s.detail}</p>}
					</li>
				))}
			</ol>
		</div>
	);
}
