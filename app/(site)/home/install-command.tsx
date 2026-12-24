"use client";

import { useEffect, useState } from "react";
import { addCommand } from "../../install";
import { SpellworkCodeBlock } from "@/registry/default/spellwork-code-block/spellwork-code-block";

export function InstallCommand({ origin, item }: { origin: string; item: string }) {
	const [base, setBase] = useState(origin);
	// Previews and local servers install from themselves.
	useEffect(() => setBase(window.location.origin), []);
	return <SpellworkCodeBlock layout="command" language="bash" label="install command" code={addCommand(item, base)} />;
}
