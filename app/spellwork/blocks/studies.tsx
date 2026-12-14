"use client";
import { useState } from "react";
import { SpellworkDashboardBlock } from "@/registry/default/spellwork-dashboard-block/spellwork-dashboard-block";
import { SpellworkAuthBlock } from "@/registry/default/spellwork-auth-block/spellwork-auth-block";
import {
	SpellworkSidebarRecipe,
	type SidebarRecipe,
} from "@/registry/default/spellwork-sidebar-block/spellwork-sidebar-recipes";
import { SpellworkAlert } from "@/registry/default/spellwork-alert/spellwork-alert";
import { ReportLedgerDemo, DigestSettingsDemo } from "../docs/blocks/previews";
import { blocks } from "./catalog";

const reports = [
	{
		id: "1",
		title: "Night inventory",
		assignee: "Alma Vesper",
		avatar: "/spellwork/art/gryffindor.webp",
		state: "Filed",
		pages: 14,
	},
	{
		id: "2",
		title: "West stair survey",
		assignee: "Elias Thorn",
		avatar: "/spellwork/art/slytherin.webp",
		state: "In review",
		pages: 8,
	},
	{
		id: "3",
		title: "The glass atlas",
		assignee: "Mara Reed",
		avatar: "/spellwork/art/hufflepuff.webp",
		state: "Draft",
		pages: 27,
	},
	{
		id: "4",
		title: "Owl loft register",
		assignee: "Rowan Flint",
		avatar: "/spellwork/art/ravenclaw.webp",
		state: "Filed",
		pages: 18,
	},
	{
		id: "5",
		title: "The lamp index",
		assignee: "Mara Reed",
		avatar: "/spellwork/art/hufflepuff.webp",
		state: "Draft",
		pages: 21,
	},
	{
		id: "6",
		title: "The winter inventory",
		assignee: "Alma Vesper",
		avatar: "/spellwork/art/gryffindor.webp",
		state: "Filed",
		pages: 32,
	},
] as const;
const periods = [
	{
		id: "7",
		label: "Last 7 days",
		reports: reports.slice(0, 3),
		activity: [
			{ label: "North", value: 2 },
			{ label: "West", value: 1 },
			{ label: "South", value: 0 },
		],
	},
	{
		id: "30",
		label: "Last 30 days",
		reports: reports.slice(0, 5),
		activity: [
			{ label: "North", value: 9 },
			{ label: "West", value: 4 },
			{ label: "South", value: 6 },
		],
	},
	{
		id: "90",
		label: "Last 90 days",
		reports,
		activity: [
			{ label: "North", value: 27 },
			{ label: "West", value: 11 },
			{ label: "South", value: 18 },
		],
	},
];
export function BlockStudy({
	id,
	hrefBase = "/spellwork/blocks",
}: {
	id: string;
	hrefBase?: string;
}) {
	const block = blocks.find((b) => b.id === id);
	const [note, setNote] = useState("");
	if (!block) return null;
	if ("mode" in block)
		return (
			<div>
				<SpellworkAuthBlock
					mode={block.mode}
					variant={block.variant}
					alternativeHref={
						hrefBase +
						"/" +
						(block.mode === "login" ? "signup" : "login") +
						"-0" +
						block.variant
					}
					resetHref={hrefBase + "/" + id + "#demo-auth-note"}
					media={
						<img
							src="/spellwork/art/observatory.svg"
							alt="Observatory near the archive"
						/>
					}
					onEmail={() =>
						setNote(
							"Form validated. No account was created and no data was sent.",
						)
					}
					onProvider={(provider) =>
						setNote(
							provider +
								" callback requested. Connect an identity provider in your app.",
						)
					}
				/>
				<div id="demo-auth-note">
					{note ? (
						<SpellworkAlert title={note} tone="info" announcement="polite" />
					) : (
						<p>
							Preview only. Password reset and OAuth require your app’s own
							endpoints.
						</p>
					)}
				</div>
			</div>
		);
	if (id === "dashboard-01")
		return <SpellworkDashboardBlock periods={periods} />;
	if (id === "report-ledger") return <ReportLedgerDemo />;
	if (id === "digest-settings") return <DigestSettingsDemo />;
	return <SpellworkSidebarRecipe recipe={id.slice(-2) as SidebarRecipe} />;
}
