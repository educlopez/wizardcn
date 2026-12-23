"use client";
import { forwardRef, useImperativeHandle, useRef, type ReactNode } from "react";
import {
	GlimmProvider,
	GlimmScope,
	type GlimmScopeHandle,
	type GlimmScopeProps,
	type ScopePlayOptions,
} from "glimm/react";
import { useSpellworkMotion } from "../spellwork-fx-core/motion";

const spellPalette = ["#17374a", "#3d7a99", "#f3ab76", "#ffe9b5"];
export type SpellworkVeilMode = "canvas" | "sweep" | "off";
export type SpellworkVeilHandle = GlimmScopeHandle;
export { supportsHtmlInCanvas as supportsSpellworkCanvas } from "glimm/react";

export function SpellworkVeilProvider({ children }: { children: ReactNode }) {
	return (
		<GlimmProvider
			palette={spellPalette}
			direction="ltr"
			sweepMs={680}
			outroMs={135}
			waveAmount={0.24}
			rippleAmount={0.32}
			brightness={0.84}
			reducedMotion="instant"
		>
			{children}
		</GlimmProvider>
	);
}
/** A scoped scene transition. The user's action does not depend on WebGL or HTML-in-Canvas. */
export const SpellworkVeil = forwardRef<
	SpellworkVeilHandle,
	Omit<GlimmScopeProps, "pageEffect"> & { mode?: SpellworkVeilMode }
>(function SpellworkVeil(
	{
		mode = "canvas",
		palette = spellPalette,
		direction = "ltr",
		sweepMs = 720,
		curve = 0.1,
		intensity = 0.72,
		...props
	},
	ref,
) {
	const scope = useRef<GlimmScopeHandle>(null),
		mayMove = useSpellworkMotion();
	useImperativeHandle(
		ref,
		() => ({
			play<T>(options: ScopePlayOptions<T> = {}) {
				if (mode !== "off" && mayMove && scope.current)
					return scope.current.play(options);
				let alive = true;
				const finish = () => {
					if (alive) {
						alive = false;
						options.onLeave?.();
					}
				};
				const cancel = () => finish();
				const commit = (value: T) => {
					if (!alive) return;
					try {
						const result = options.change?.(value);
						options.onBurst?.();
						Promise.resolve(result)
							.catch((error) => {
								if (alive) options.onFail?.(error);
							})
							.finally(finish);
					} catch (error) {
						if (alive) options.onFail?.(error);
						finish();
					}
				};
				try {
					if (options.work)
						void options.work().then(commit, (error) => {
							if (alive) options.onFail?.(error);
							finish();
						});
					else commit(undefined as T);
				} catch (error) {
					if (alive) options.onFail?.(error);
					finish();
				}
				return { cancel, fastForward: () => {} };
			},
		}),
		[mode, mayMove],
	);
	return (
		<GlimmScope
			{...props}
			ref={scope}
			palette={palette}
			direction={direction}
			sweepMs={sweepMs}
			curve={curve}
			intensity={intensity}
			pageEffect={mode === "canvas" && mayMove}
		/>
	);
});
