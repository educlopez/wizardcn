"use client";
import { useId, useRef, type ComponentProps, type CSSProperties } from "react";
import { OTPInput, REGEXP_ONLY_DIGITS } from "input-otp";
import { useSpark } from "../spellwork-core/runtime";
export function SpellworkInputOtp({
	label,
	length = 6,
	onComplete,
	...props
}: Omit<
	ComponentProps<typeof OTPInput>,
	"maxLength" | "render" | "children"
> & { label: string; length?: number }) {
	const id = useId();
	const frame = useRef<HTMLDivElement>(null),
		cast = useSpark();
	return (
		<div className="spellwork-ui">
			<div className="field">
				<label htmlFor={props.id ?? id}>{label}</label>
				<OTPInput
					id={id}
					autoComplete="one-time-code"
					inputMode="numeric"
					pattern={REGEXP_ONLY_DIGITS}
					{...props}
					onComplete={(value) => {
						cast.current?.(frame.current, "lattice", {
							tone: "rails",
							count: length,
							baseline: 0.81,
						});
						onComplete?.(value);
					}}
					maxLength={length}
					containerClassName={`sw-otp ${props.containerClassName ?? ""}`}
					render={({ slots }) => (
						<div
							ref={frame}
							className="sw-inline"
							data-complete={
								slots.length > 0 &&
								slots.every((slot) => slot.char !== null && !!slot.char)
							}
							aria-hidden="true"
						>
							{slots.map((slot, i) => (
								<span
									className="sw-otp-slot"
									key={i}
									data-active={slot.isActive}
									data-filled={!!slot.char}
									style={{ "--otp-index": Math.min(7, i) } as CSSProperties}
								>
									{slot.char ?? slot.placeholderChar ?? ""}
									{slot.hasFakeCaret && <span className="sw-otp-caret" />}
								</span>
							))}
						</div>
					)}
				/>
			</div>
		</div>
	);
}
