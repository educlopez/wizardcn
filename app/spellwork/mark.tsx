import s from "./spellwork.module.css";
export function SpellworkMark({ className }: { className?: string }) {
	return (
		<span
			className={[s.mark, className].filter(Boolean).join(" ")}
			aria-hidden="true"
		>
			<img
				src="/spellwork/art/spellwork-mark.svg"
				width="32"
				height="32"
				alt=""
			/>
		</span>
	);
}
