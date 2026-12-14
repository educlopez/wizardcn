"use client";
import {
	VoiceBeam,
	type VoiceBeamProps,
	type VoiceBeamMotion,
} from "voice-glow";
import { useCallback, useEffect, useRef } from "react";
import { useSpellworkMotion } from "../spellwork-fx-core/motion";

export { useSpellworkMicrophone } from "./microphone";

export function SpellworkVoice({
	active = true,
	paused = false,
	colorVariant = "gold",
	strength = 0.78,
	theme = "dark",
	processing = false,
	motion,
	...props
}: VoiceBeamProps & { processing?: boolean }) {
	const mayMove = useSpellworkMotion();
	const began = useRef(0);
	useEffect(() => {
		began.current = processing ? performance.now() : 0;
	}, [processing]);
	/* Local timing on the public motion API; does not use a Pro hook or analyse speech. */
	const travel = useCallback((): VoiceBeamMotion => {
		const t = began.current ? (performance.now() - began.current) / 1000 : 0;
		const enter = Math.min(1, t / 0.42);
		const gather = enter * enter * (3 - 2 * enter);
		return {
			gather,
			offset: Math.sin(t * 2.65) * 0.9 * gather,
			stretch: 0.17 + 0.32 * Math.abs(Math.cos(t * 2.65)),
			heldLevel: 0.54,
			cornerFollow: 0.72,
		};
	}, []);
	const running = active && !paused && mayMove;
	return (
		<VoiceBeam
			{...props}
			theme={theme}
			colorVariant={colorVariant}
			strength={mayMove ? strength : 0}
			active={active && mayMove}
			paused={paused}
			motion={motion ?? (processing && running ? travel : null)}
			data-sw-voice={running ? "active" : "still"}
		/>
	);
}
