"use client";
import { useEffect, useState } from "react";
import {
	SpellworkReportLedger,
	type LedgerReport,
} from "@/registry/default/spellwork-report-ledger/spellwork-report-ledger";
import {
	SpellworkDigestSettings,
	type DigestPreferences,
} from "@/registry/default/spellwork-digest-settings/spellwork-digest-settings";

const reports: LedgerReport[] = [
	{
		id: "r-01",
		title: "Night inventory",
		assignee: "Alma Vesper",
		avatar: "/spellwork/art/gryffindor.webp",
		state: "Filed",
		pages: 14,
	},
	{
		id: "r-02",
		title: "West stair survey",
		assignee: "Elias Thorn",
		avatar: "/spellwork/art/slytherin.webp",
		state: "In review",
		pages: 8,
	},
	{
		id: "r-03",
		title: "Glass atlas",
		assignee: "Alma Vesper",
		avatar: "/spellwork/art/gryffindor.webp",
		state: "Draft",
		pages: 27,
	},
	{
		id: "r-04",
		title: "Owl loft register",
		assignee: "Elias Thorn",
		avatar: "/spellwork/art/slytherin.webp",
		state: "In review",
		pages: 16,
	},
	{
		id: "r-05",
		title: "Copper seals",
		assignee: "Alma Vesper",
		avatar: "/spellwork/art/gryffindor.webp",
		state: "Filed",
		pages: 12,
	},
];
export function ReportLedgerDemo() {
	return <SpellworkReportLedger reports={reports} />;
}
const initialDigest: DigestPreferences = {
	delivery: true,
	email: "reader@example.com",
	frequency: "weekly",
};
const digestKey = "spellwork-demo-digest";
export function DigestSettingsDemo() {
	const [stored, setStored] = useState<DigestPreferences>();
	useEffect(() => {
		try {
			const data: unknown = JSON.parse(
				sessionStorage.getItem(digestKey) ?? "null",
			);
			if (
				data &&
				typeof data === "object" &&
				"delivery" in data &&
				typeof data.delivery === "boolean" &&
				"email" in data &&
				typeof data.email === "string" &&
				"frequency" in data &&
				(data.frequency === "daily" || data.frequency === "weekly")
			) {
				setStored({
					delivery: data.delivery,
					email: data.email,
					frequency: data.frequency,
				});
			}
		} catch {
			/* The demo can still be used with default values when storage cannot be read. */
		}
	}, []);
	return (
		<SpellworkDigestSettings
			key={stored ? "stored" : "default"}
			initial={stored ?? initialDigest}
			onSave={(preferences) =>
				sessionStorage.setItem(digestKey, JSON.stringify(preferences))
			}
		/>
	);
}
