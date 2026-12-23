"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useSpellworkMotion } from "../spellwork-fx-core/motion";
import definitions from "./familiar-definitions.json";
import { familiarArt } from "./familiar-art";
import type { LivingFamiliar } from "./familiar-engine";
import "./familiar.css";

export type FamiliarState =
	| "idle"
	| "thinking"
	| "working"
	| "waiting"
	| "blocked"
	| "done";
export type FamiliarMood = "neutral" | "happy";

export const familiarKinds = [
	"owl",
	"frog",
	"cat",
	"eagle",
	"serpent",
	"lion",
	"badger",
] as const;
export type FamiliarKind = (typeof familiarKinds)[number];
export type FamiliarMaterial = "flat" | "fluffy" | "glass";
export const familiarColors: Record<FamiliarKind, string> = {
	owl: "#d8c697",
	frog: "#89a95d",
	cat: "#a483cc",
	eagle: "#7cace0",
	serpent: "#3cba90",
	lion: "#d88451",
	badger: "#e5b960",
};
export function SpellworkFamiliar({
	kind,
	size = 88,
	state = "idle",
	mood = "neutral",
	material = "fluffy",
	live = true,
	followPointer = true,
	label,
	className,
	style,
}: {
	kind: FamiliarKind;
	size?: number;
	state?: FamiliarState;
	mood?: FamiliarMood;
	material?: FamiliarMaterial;
	live?: boolean;
	followPointer?: boolean;
	label?: string;
	className?: string;
	style?: CSSProperties;
}) {
	const frame = useRef<HTMLSpanElement>(null),
		stage = useRef<HTMLCanvasElement>(null),
		mounted = useRef<LivingFamiliar | null>(null);
	const [visible, setVisible] = useState(false);
	const [alive, setAlive] = useState(false);
	const mayMove = useSpellworkMotion();
	const definition = definitions[kind],
		color = familiarColors[kind];
	const latest = useRef({ state, mood, followPointer });
	useEffect(() => {
		latest.current = { state, mood, followPointer };
		mounted.current?.update(latest.current);
	}, [state, mood, followPointer]);
	useEffect(() => {
		if (!live || !frame.current) return;
		if (!("IntersectionObserver" in window)) {
			setVisible(true);
			return;
		}
		const io = new IntersectionObserver(
			([entry]) => setVisible(entry.isIntersecting),
			{ rootMargin: "24px" },
		);
		io.observe(frame.current);
		return () => io.disconnect();
	}, [live]);
	useEffect(() => {
		const canvas = stage.current;
		const contrast = matchMedia("(forced-colors: active)").matches;
		if (!canvas || !live || !visible || material === "flat" || contrast) return;
		let current = true;
		void import("./familiar-engine")
			.then(({ mountFamiliar }) => {
				if (!current) return;
				mounted.current = mountFamiliar(canvas, {
					kind,
					glass: material === "glass",
					still: !mayMove,
					look: latest.current,
				});
				setAlive(Boolean(mounted.current));
			})
			.catch(() => undefined);
		return () => {
			current = false;
			mounted.current?.dispose();
			mounted.current = null;
		};
	}, [kind, live, material, visible, mayMove, size]);
	// The last frame stays on the canvas when the familiar scrolls out of view.
	const sculpted = alive && live && material !== "flat";
	const eyes = definition.eyes;
	const name = label ?? definition.name;
	return (
		<span
			ref={frame}
			role={name ? "img" : undefined}
			aria-label={name || undefined}
			aria-hidden={name ? undefined : true}
			className={["sw-familiar", className].filter(Boolean).join(" ")}
			style={{ width: size, height: size, ...style }}
			data-familiar={kind}
			data-state={state}
			data-animated={sculpted || undefined}
		>
			<svg
				className="sw-familiar-still"
				aria-hidden="true"
				viewBox="0 0 100 100"
			>
				<path d={definition.body.path} fill={color} />
				<g className="sw-familiar-face-still">
					{familiarArt[kind].map(([fill, d]) => (
						<path key={d} d={d} fill={fill} />
					))}
				</g>
				{[-1, 1].map((side) => (
					<rect
						key={side}
						x={eyes.x + (side * eyes.spacing) / 2 - 2.45 * eyes.scale}
						y={eyes.y - 6 * eyes.scale}
						width={4.9 * eyes.scale}
						height={12 * eyes.scale}
						rx={2.2 * eyes.scale}
						fill="#201725"
					/>
				))}
			</svg>
			<canvas className="sw-familiar-stage" ref={stage} aria-hidden="true" />
		</span>
	);
}
