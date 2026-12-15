"use client";
import { useState } from "react";
import { SpellworkCard } from "@/registry/default/spellwork-card/spellwork-card";
import { SpellworkAlert } from "@/registry/default/spellwork-alert/spellwork-alert";
import { SpellworkBadge } from "@/registry/default/spellwork-badge/spellwork-badge";
import { SpellworkAvatar } from "@/registry/default/spellwork-avatar/spellwork-avatar";
import { SpellworkKbd } from "@/registry/default/spellwork-kbd/spellwork-kbd";
import { SpellworkSeparator } from "@/registry/default/spellwork-separator/spellwork-separator";
import { SpellworkProgress } from "@/registry/default/spellwork-progress/spellwork-progress";
import { SpellworkSkeleton } from "@/registry/default/spellwork-skeleton/spellwork-skeleton";
import { SpellworkSpinner } from "@/registry/default/spellwork-spinner/spellwork-spinner";
import { SpellworkEmpty } from "@/registry/default/spellwork-empty/spellwork-empty";
import { SpellworkAspectRatio } from "@/registry/default/spellwork-aspect-ratio/spellwork-aspect-ratio";
import { SpellworkBreadcrumb } from "@/registry/default/spellwork-breadcrumb/spellwork-breadcrumb";
import { SpellworkPagination } from "@/registry/default/spellwork-pagination/spellwork-pagination";
import { SpellworkTabs } from "@/registry/default/spellwork-tabs/spellwork-tabs";
import { SpellworkTable } from "@/registry/default/spellwork-table/spellwork-table";
import { SpellworkDataTable } from "@/registry/default/spellwork-data-table/spellwork-data-table";
import { SpellworkCollapsible } from "@/registry/default/spellwork-collapsible/spellwork-collapsible";
import { SpellworkAccordion } from "@/registry/default/spellwork-accordion/spellwork-accordion";
import { SpellworkToggle } from "@/registry/default/spellwork-toggle/spellwork-toggle";
import { SpellworkToggleGroup } from "@/registry/default/spellwork-toggle-group/spellwork-toggle-group";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { SpellworkSwitch } from "@/registry/default/spellwork-switch/spellwork-switch";
import { SpellworkDropdownMenu } from "@/registry/default/spellwork-dropdown-menu/spellwork-dropdown-menu";
import { SpellworkPopover } from "@/registry/default/spellwork-popover/spellwork-popover";
import { SpellworkTooltip } from "@/registry/default/spellwork-tooltip/spellwork-tooltip";
import { SpellworkAlertDialog } from "@/registry/default/spellwork-alert-dialog/spellwork-alert-dialog";
import {
	SpellworkToast,
	SpellworkToastProvider,
} from "@/registry/default/spellwork-toast/spellwork-toast";
import type { Slug } from "./catalog";
import { PreviewFinal } from "./preview-final";
import { HouseRail } from "../familiars/house-rail";
import s from "./docs.module.css";

const alma = {
	name: "Alma Vesper",
	src: "/spellwork/art/gryffindor.webp",
	house: "Gryffindor",
};
const elias = {
	name: "Elias Thorn",
	src: "/spellwork/art/slytherin.webp",
	house: "Slytherin",
};
const portraits = [
	alma,
	elias,
	{
		name: "Mara Reed",
		src: "/spellwork/art/hufflepuff.webp",
		house: "Hufflepuff",
	},
	{
		name: "Rowan Flint",
		src: "/spellwork/art/ravenclaw.webp",
		house: "Ravenclaw",
	},
];
const records = [
	{ id: "1", name: "Night inventory", shelf: "North", pages: 14, owner: alma },
	{ id: "2", name: "Ink recipes", shelf: "West", pages: 8, owner: elias },
	{ id: "3", name: "Glass specimens", shelf: "South", pages: 27, owner: alma },
	{ id: "4", name: "Copper seals", shelf: "East", pages: 16, owner: elias },
	{ id: "5", name: "Feather study", shelf: "North", pages: 9, owner: alma },
];
const alertSamples = [
	{
		tone: "info",
		title: "Catalog updated",
		text: "Three new reports are available.",
	},
	{
		tone: "success",
		title: "Report saved",
		text: "The draft is ready for review.",
	},
	{
		tone: "warning",
		title: "Review due tomorrow",
		text: "The west stair survey is still pending.",
	},
	{
		tone: "danger",
		title: "Report could not be saved",
		text: "Your changes are still in the editor.",
	},
] as const;
const tabContent = [
	{
		value: "overview",
		label: "Overview",
		content: "14 plates have been catalogued.",
	},
	{
		value: "members",
		label: "Members",
		content: "Only invited contributors can edit reports.",
	},
	{
		value: "history",
		label: "History",
		content: "The first report was filed this morning.",
	},
];
function Owner({ owner }: { owner: typeof alma }) {
	return (
		<div className={s.tableOwner}>
			<span aria-hidden="true">
				<SpellworkAvatar {...owner} size={26} />
			</span>
			{owner.name}
		</div>
	);
}

export function PreviewMore({ slug, compact }: { slug: Slug; compact?: boolean }) {
	const [page, setPage] = useState(2);
	const [feedback, setFeedback] = useState("");
	const [toast, setToast] = useState(false);
	const [uploaded, setUploaded] = useState(28);
	const [loaded, setLoaded] = useState(false);
	const [discarded, setDiscarded] = useState(false);
	switch (slug) {
		case "card":
			return (
				<div className={s.specimen}>
					<SpellworkCard
						title="Field report"
						description="Latest observations from the north cabinet."
						media={
							<img
								src="/spellwork/art/observatory.svg"
								alt="Silhouette of the observatory by moonlight"
							/>
						}
					>
						<p>14 plates catalogued.</p>
					</SpellworkCard>
				</div>
			);
		case "alert":
			return (
				<div className={s.specimen}>
					<SpellworkTabs
						label="Alert states"
						variant="engraved"
						tabs={alertSamples.map(({ tone, title, text }) => ({
							value: tone,
							label: tone[0].toUpperCase() + tone.slice(1),
							content: (
								<SpellworkAlert tone={tone} title={title}>
									{text}
								</SpellworkAlert>
							),
						}))}
					/>
				</div>
			);
		case "badge":
			return (
				<div className={s.specimen}>
					<div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
						<SpellworkBadge>Draft</SpellworkBadge>
						<SpellworkBadge tone="success">Ready</SpellworkBadge>
						<SpellworkBadge tone="warning">Review</SpellworkBadge>
						<SpellworkBadge tone="danger">Failed</SpellworkBadge>
					</div>
				</div>
			);
		case "avatar":
			if (compact)
				return (
					<div className={s.bookAvatarGallery}>
						<div className={s.bookPortraits}>
							{portraits.map(({ name, src }) => (
								<SpellworkAvatar key={name} name={name} src={src} size={36} />
							))}
							<SpellworkAvatar name="Fallback initials" size={36} />
						</div>
						<HouseRail compact />
					</div>
				);
			return (
				<div className={s.avatarGallery}>
					<div className={s.specimenOwners}>
						{portraits.map((person) => (
							<div key={person.name}>
								<span aria-hidden="true">
									<SpellworkAvatar {...person} size={50} />
								</span>
								<span>
									{person.name}
									<small className={s.portraitHouse}>{person.house}</small>
								</span>
							</div>
						))}
						<div>
							<SpellworkAvatar name="Fallback initials" size={50} />
						</div>
					</div>
					<HouseRail />
				</div>
			);
		case "kbd":
			return (
				<p>
					Close with <SpellworkKbd>Esc</SpellworkKbd>
				</p>
			);
		case "separator":
			return (
				<div className={s.specimen}>
					<p>Field notes</p>
					<SpellworkSeparator />
					<p>Archived plates</p>
				</div>
			);
		case "progress":
			return (
				<div className={s.specimen}>
					<SpellworkProgress label="Archive upload" value={uploaded} />
					<div>
						<SpellworkButton
							quiet
							onClick={() =>
								setUploaded(
									uploaded === 100 ? 28 : Math.min(uploaded + 24, 100),
								)
							}
						>
							{uploaded === 100 ? "Reset sample" : "Add next batch"}
						</SpellworkButton>
					</div>
				</div>
			);
		case "skeleton":
			return (
				<div className={s.specimen}>
					<div
						className={s.skeletonCard}
						aria-busy={!loaded}
						aria-label="Report preview"
					>
						{loaded ? (
							<SpellworkCard
								title="West stair survey"
								description="Field notes · 8 pages"
								media={
									<img
										src="/spellwork/art/atlas.svg"
										alt="Ink floor plan of the archive passages"
									/>
								}
							/>
						) : (
							<>
								<SpellworkSkeleton height="8rem" />
								<SpellworkSkeleton width="65%" />
								<SpellworkSkeleton width="84%" />
							</>
						)}
					</div>
					<div>
						<SpellworkButton quiet onClick={() => setLoaded(!loaded)}>
							{loaded ? "Reset preview" : "Show loaded content"}
						</SpellworkButton>
					</div>
				</div>
			);
		case "spinner":
			return <SpellworkSpinner label="Checking the archive" />;
		case "empty":
			return (
				<SpellworkEmpty
					title="No reports"
					description="Filed reports will appear here."
				/>
			);
		case "aspect-ratio":
			return (
				<div className={s.specimen}>
					<SpellworkAspectRatio ratio={16 / 9}>
						<img
							className={s.specimenImage}
							src="/spellwork/art/observatory.svg"
							alt="An observatory and candlelit towers overlooking a misty wooded ridge"
						/>
					</SpellworkAspectRatio>
				</div>
			);
		case "breadcrumb":
			return (
				<SpellworkBreadcrumb
					items={[
						{ label: "Spellwork", href: "/spellwork/docs" },
						{ label: "Components", href: "/spellwork/docs/button" },
						{ label: "Breadcrumb", href: "/spellwork/docs/breadcrumb" },
					]}
				/>
			);
		case "pagination":
			return (
				<div className={s.specimen}>
					<SpellworkPagination page={page} pages={12} onPageChange={setPage} />
					<p role="status">Page {page} of 12</p>
				</div>
			);
		case "tabs":
			return (
				<div className={s.specimen}>
					<div className={s.tabSpecimens}>
						{(["engraved", "ink", "folio"] as const).map((variant, i) => (
							<div key={variant}>
								<p>{["Engraved brass", "Wet ink", "Paper folio"][i]}</p>
								<SpellworkTabs
									label={["Engraved brass", "Wet ink", "Paper folio"][i]}
									variant={variant}
									tabs={tabContent}
								/>
							</div>
						))}
					</div>
				</div>
			);
		case "table":
			return (
				<SpellworkTable caption="Filed reports">
					<thead>
						<tr>
							<th scope="col">Title</th>
							<th scope="col">Owner</th>
							<th scope="col">Shelf</th>
							<th scope="col">Pages</th>
						</tr>
					</thead>
					<tbody>
						{records.slice(0, 3).map((r) => (
							<tr key={r.id}>
								<td>{r.name}</td>
								<td>
									<Owner owner={r.owner} />
								</td>
								<td>{r.shelf}</td>
								<td>{r.pages}</td>
							</tr>
						))}
					</tbody>
				</SpellworkTable>
			);
		case "data-table":
			return (
				<SpellworkDataTable
					caption="Filed reports"
					rows={records}
					columns={[
						{ id: "name", label: "Title", value: (r) => r.name },
						{
							id: "owner",
							label: "Owner",
							value: (r) => r.owner.name,
							render: (r) => <Owner owner={r.owner} />,
						},
						{ id: "shelf", label: "Shelf", value: (r) => r.shelf },
						{ id: "pages", label: "Pages", value: (r) => r.pages },
					]}
					rowKey={(r) => r.id}
					pageSize={3}
				/>
			);
		case "collapsible":
			return (
				<div className={s.specimen}>
					<SpellworkCollapsible label="View notes">
						Review the file before sharing it.
					</SpellworkCollapsible>
				</div>
			);
		case "accordion":
			return (
				<div className={s.specimen}>
					<SpellworkAccordion
						items={[
							{
								id: "access",
								label: "Who has access?",
								content: "Only invited members.",
							},
							{
								id: "notifications",
								label: "When are digests sent?",
								content: "Once a week.",
							},
							{
								id: "retention",
								label: "Can I archive reports?",
								content: "Filed reports stay in your library.",
							},
						]}
					/>
				</div>
			);
		case "toggle":
			return <SpellworkToggle>Pin report</SpellworkToggle>;
		case "toggle-group":
			return (
				<SpellworkToggleGroup
					label="Density"
					defaultValue={["normal"]}
					items={[
						{ value: "normal", label: "Normal" },
						{ value: "compact", label: "Compact" },
						{ value: "wide", label: "Wide" },
					]}
				/>
			);
		case "dropdown-menu":
			return (
				<div className={s.specimen}>
					<div>
						<SpellworkDropdownMenu
							label="Display options"
							items={[
								{
									id: "normal",
									label: "Normal",
									onSelect: () => setFeedback("Normal layout"),
								},
								{
									id: "compact",
									label: "Compact",
									onSelect: () => setFeedback("Compact layout"),
								},
								{
									id: "custom",
									label: "Custom",
									disabled: true,
									onSelect: () => {},
								},
							]}
						/>
					</div>
					<p role="status" className={s.status}>
						{feedback}
					</p>
				</div>
			);
		case "popover":
			return (
				<SpellworkPopover label="View options" title="Cabinet preferences">
					<div className={s.noteContent}>
						<p>Choose which fields appear in the report list.</p>
						<SpellworkSwitch defaultChecked>Show assignees</SpellworkSwitch>
						<SpellworkSwitch>Show filed reports</SpellworkSwitch>
					</div>
				</SpellworkPopover>
			);
		case "tooltip":
			return (
				<SpellworkTooltip content="Invitation only">
					<SpellworkButton quiet>Workspace access</SpellworkButton>
				</SpellworkTooltip>
			);
		case "alert-dialog":
			return (
				<div className={s.specimen}>
					<div>
						{discarded ? (
							<SpellworkButton
								quiet
								onClick={() => {
									setDiscarded(false);
									setFeedback("Sample draft restored.");
								}}
							>
								Restore sample draft
							</SpellworkButton>
						) : (
							<SpellworkAlertDialog
								title="Discard sample draft?"
								description="This removes the draft from this preview only."
								openLabel="Discard sample draft"
								cancelLabel="Keep draft"
								actionLabel="Discard draft"
								onConfirm={() => {
									setDiscarded(true);
									setFeedback("Sample draft discarded.");
								}}
							/>
						)}
					</div>
					<p role="status" className={s.status}>
						{feedback}
					</p>
				</div>
			);
		case "toast":
			return (
				<SpellworkToastProvider>
					<SpellworkButton quiet onClick={() => setToast(true)}>
						Show notification
					</SpellworkButton>
					<SpellworkToast
						title="Report saved"
						description="West stair survey was added to the archive."
						open={toast}
						onOpenChange={setToast}
					/>
				</SpellworkToastProvider>
			);
		default:
			return <PreviewFinal slug={slug} />;
	}
}
