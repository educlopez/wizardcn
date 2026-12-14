"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
	validateAvatar,
	type AvatarDefinition,
	type AvatarMood,
	type AvatarState,
} from "open-bot-avatar";
import type { AvatarOptions, MountedAvatar } from "open-bot-avatar/dom";
import { useSpellworkMotion } from "../spellwork-fx-core/motion";
import definitions from "./familiar-definitions.json";
import { familiarArt } from "./familiar-art";
import { withFamiliarArt } from "./familiar-finish";
import "./familiar.css";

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
export const houseFamiliars = [
	{ kind: "lion", house: "Gryffindor" },
	{ kind: "serpent", house: "Slytherin" },
	{ kind: "eagle", house: "Ravenclaw" },
	{ kind: "badger", house: "Hufflepuff" },
] as const;
export const familiarColors: Record<FamiliarKind, string> = {
	owl: "#d8c697",
	frog: "#89a95d",
	cat: "#a483cc",
	eagle: "#7cace0",
	serpent: "#3cba90",
	lion: "#d88451",
	badger: "#e5b960",
};
const validated = Object.fromEntries(
	familiarKinds.map((kind) => {
		const result = validateAvatar(definitions[kind]);
		if (!result.ok)
			throw new Error(
				"Invalid familiar: " + kind + " " + result.errors.join(", "),
			);
		return [kind, result.value];
	}),
) as Record<FamiliarKind, AvatarDefinition>;

function addFaceDetails(view: Element, kind: FamiliarKind) {
	const svgNS = "http://www.w3.org/2000/svg";
	const svg = document.createElementNS(svgNS, "svg");
	svg.setAttribute("class", "sw-familiar-face");
	svg.setAttribute("viewBox", "0 0 100 100");
	svg.setAttribute("aria-hidden", "true");
	for (const [fill, d] of familiarArt[kind]) {
		const path = document.createElementNS(svgNS, "path");
		path.setAttribute("fill", fill);
		path.setAttribute("d", d);
		svg.append(path);
	}
	view.insertBefore(svg, view.querySelector("[data-eye]"));
}

async function getMaterial(
	material: FamiliarMaterial,
): Promise<AvatarOptions["material"]> {
	if (material === "fluffy")
		return (await import("open-bot-avatar/materials/fluffy")).fluffy;
	if (material === "glass")
		return (await import("open-bot-avatar/materials/glass")).glass;
	return "flat";
}
export function SpellworkFamiliar({
	kind,
	size = 88,
	state = "idle",
	mood = "neutral",
	material = "flat",
	live = true,
	followPointer = true,
	label,
	className,
	style,
}: {
	kind: FamiliarKind;
	size?: number;
	state?: AvatarState;
	mood?: AvatarMood;
	material?: FamiliarMaterial;
	live?: boolean;
	followPointer?: boolean;
	label?: string;
	className?: string;
	style?: CSSProperties;
}) {
	const frame = useRef<HTMLSpanElement>(null),
		stage = useRef<HTMLSpanElement>(null),
		mounted = useRef<MountedAvatar | null>(null);
	const [visible, setVisible] = useState(false);
	const mayMove = useSpellworkMotion();
	const definition = validated[kind],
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
		const outer = frame.current,
			host = stage.current;
		if (!outer || !host || !live || !visible || !mayMove) return;
		let alive = true;
		// The SVG scene lets the face travel with the original body transforms.
		const paint = new MutationObserver(() => {
			const view = host.querySelector("[data-view]");
			if (view && !view.querySelector(".sw-familiar-face")) {
				addFaceDetails(view, kind);
			}
			outer.toggleAttribute(
				"data-animated",
				Boolean(view || host.querySelector("canvas")),
			);
		});
		paint.observe(host, { childList: true });
		Promise.all([import("open-bot-avatar/dom"), getMaterial(material)])
			.then(([engine, surface]) => {
				if (!alive) return;
				mounted.current = engine.mountAvatar(host, {
					definition,
					color,
					material:
						surface && surface !== "flat"
							? withFamiliarArt(surface, kind, () =>
									queueMicrotask(() => {
										if (alive) mounted.current?.update({ renderer: "scene" });
									}),
								)
							: surface,
					renderer: material === "flat" ? "scene" : undefined,
					label: "",
					...latest.current,
				});
			})
			.catch(() => {
				if (alive) host.replaceChildren();
			});
		return () => {
			alive = false;
			paint.disconnect();
			mounted.current?.destroy();
			mounted.current = null;
			delete outer.dataset.animated;
		};
	}, [definition, color, kind, live, material, visible, mayMove]);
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
			<span className="sw-familiar-stage" ref={stage} aria-hidden="true" />
		</span>
	);
}
