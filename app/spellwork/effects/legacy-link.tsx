"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function LegacyEffectLink() {
	const router = useRouter();
	useEffect(() => {
		const hash = window.location.hash;
		const familiar = new URLSearchParams(window.location.search).get(
			"familiar",
		);
		const slug =
			hash === "#veil"
				? "veil"
				: hash === "#beam"
					? "beam"
					: hash === "#voice"
						? "voice"
						: hash === "#familiars" || familiar
							? "familiar"
							: "";
		if (slug)
			router.replace(
				"/spellwork/docs/" +
					slug +
					(slug === "familiar" && familiar
						? "?familiar=" + encodeURIComponent(familiar)
						: "") +
					"#preview",
			);
	}, [router]);
	return null;
}
