"use client";
import Link from "next/link";
import { useState } from "react";
import {
	SpellworkFamiliar,
	familiarColors,
} from "@/registry/default/spellwork-familiar/spellwork-familiar";
import type { CSSProperties } from "react";
import s from "./familiar-rail.module.css";

const kinds = ["lion", "serpent", "eagle", "badger"] as const;

function FamiliarLink({ kind, compact }: { kind: (typeof kinds)[number]; compact: boolean }) {
	const [hover, setHover] = useState(false),
		[focus, setFocus] = useState(false);
	return (
		<Link
			className={s.card}
			href={`/spellwork/docs/familiar?familiar=${kind}#preview`}
			style={{ "--familiar-accent": familiarColors[kind] } as CSSProperties}
			onPointerEnter={(event) => {
				if (event.pointerType === "mouse") setHover(true);
			}}
			onPointerLeave={() => setHover(false)}
			onFocus={(event) => {
				if (event.currentTarget.matches(":focus-visible")) setFocus(true);
			}}
			onBlur={() => setFocus(false)}
		>
			<SpellworkFamiliar
				kind={kind}
				size={compact ? 32 : 66}
				label=""
				material="fluffy"
				followPointer={hover || focus}
				mood={hover || focus ? "happy" : "neutral"}
			/>
			<div>
				<strong>{kind[0].toUpperCase() + kind.slice(1)}</strong>
				{!compact && <span>Familiar</span>}
			</div>
			<span className={s.arrow} aria-hidden="true">
				→
			</span>
		</Link>
	);
}
export function FamiliarRail({ compact = false }: { compact?: boolean }) {
	return (
		<div className={s.rail} data-compact={compact || undefined}>
			{kinds.map((kind) => (
				<FamiliarLink key={kind} kind={kind} compact={compact} />
			))}
		</div>
	);
}
