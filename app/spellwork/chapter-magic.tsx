import s from "./folio-chapters.module.css";

const line = "M20 264C151 283 90 83 234 125S300 340 419 238 477 61 614 110";

export function ChapterMagic() {
	return (
		<div className={s.magic} aria-hidden="true">
			<div className={s.magicHalo} />
			<svg className={s.sigil} viewBox="0 0 640 360" fill="none" stroke="currentColor">
				<g className={s.orbitGlyph}>
					<circle cx="320" cy="180" r="118" /><circle cx="320" cy="180" r="134" strokeDasharray="1 9" />
					<path d="M320 45 437 246H203Z M320 315 437 114H203Z" />
					<path d="M320 51v260M190 180h260" opacity=".5" />
				</g>
				<path d={line} className={s.spellTrace} pathLength="1" />
				<path d={line} className={s.scrollTrace} pathLength="1" />
				<path d={line} className={s.spellEdge} pathLength="1" />
				<g className={s.sparks} fill="currentColor" stroke="none">
					{Array.from({ length: 18 }, (_, i) => (
						<circle key={i} cx={110 + (i * 131) % 472} cy={64 + (i * 83) % 229} r={i % 4 === 0 ? 2.8 : 1.4} />
					))}
				</g>
			</svg>
		</div>
	);
}
