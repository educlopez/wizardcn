"use client";
import { BorderBeam, type BorderBeamProps } from "border-beam";
import { useState } from "react";
import { useSpellworkMotion } from "../spellwork-fx-core/motion";

export type SpellworkBeamProps = BorderBeamProps & {
	/** Keep a halo dormant until hover or keyboard focus when used on repeated cards. */
	trigger?: "intent" | "always";
};
export function SpellworkBeam({
	trigger = "intent",
	active = true,
	colorVariant = "gold",
	size = "md",
	strength = 0.65,
	duration = 2.7,
	onPointerEnter,
	onPointerLeave,
	onFocus,
	onBlur,
	...props
}: SpellworkBeamProps) {
	const mayMove = useSpellworkMotion();
	const [pointer, setPointer] = useState(false),
		[focus, setFocus] = useState(false);
	const running =
		active && mayMove && (trigger === "always" || pointer || focus);
	return (
		<BorderBeam
			{...props}
			size={size}
			colorVariant={colorVariant}
			strength={strength}
			duration={duration}
			active={running}
			data-sw-beam={running ? "active" : "still"}
			onPointerEnter={(event) => {
				if (
					event.pointerType === "mouse" &&
					matchMedia("(hover: hover)").matches
				)
					setPointer(true);
				onPointerEnter?.(event);
			}}
			onPointerLeave={(event) => {
				setPointer(false);
				onPointerLeave?.(event);
			}}
			onFocus={(event) => {
				if (event.target.matches(":focus-visible")) setFocus(true);
				onFocus?.(event);
			}}
			onBlur={(event) => {
				if (!event.currentTarget.contains(event.relatedTarget)) setFocus(false);
				onBlur?.(event);
			}}
		/>
	);
}
