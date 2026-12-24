"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { EffectPreview } from "../effects/studio";
import { getFamiliarKind } from "./selection";

function FromAddress() {
	return <EffectPreview slug="familiar" initial={getFamiliarKind(useSearchParams().get("familiar") ?? undefined)} />;
}

/** The animal named in the address. It is read in the browser, so the page itself stays static. */
export function ChosenFamiliar() {
	return <Suspense fallback={<EffectPreview slug="familiar" initial="owl" />}><FromAddress /></Suspense>;
}
