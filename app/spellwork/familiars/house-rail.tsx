"use client";
import Link from "next/link";
import { useState } from "react";
import {
	SpellworkFamiliar,
	houseFamiliars,
	familiarColors,
} from "@/registry/default/spellwork-familiar/spellwork-familiar";
import type { CSSProperties } from "react";
import s from "./house-rail.module.css";

function HouseLink({ kind, house, compact }: (typeof houseFamiliars)[number] & { compact: boolean }) {
	const [hover, setHover] = useState(false),
		[focus, setFocus] = useState(false);
	return (
		<Link
			className={s.card}
			href={`/spellwork/docs/familiar?familiar=${kind}#preview`}
			style={{ "--house-accent": familiarColors[kind] } as CSSProperties}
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
				<strong>{house}</strong>
				{!compact && <span>{kind[0].toUpperCase() + kind.slice(1)} familiar</span>}
			</div>
			<span className={s.arrow} aria-hidden="true">
				→
			</span>
		</Link>
	);
}
export function HouseRail({ compact = false }: { compact?: boolean }) {
	return (
		<div className={s.rail} data-compact={compact || undefined}>
			{houseFamiliars.map((house) => (
				<HouseLink key={house.kind} {...house} compact={compact} />
			))}
		</div>
	);
}
