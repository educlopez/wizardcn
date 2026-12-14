import definitions from "@/registry/default/spellwork-familiar/familiar-definitions.json";
import type { FamiliarKind } from "@/registry/default/spellwork-familiar/spellwork-familiar";

export function getFamiliarKind(
	value: string | string[] | undefined,
): FamiliarKind {
	return typeof value === "string" && Object.hasOwn(definitions, value)
		? (value as FamiliarKind)
		: "owl";
}
