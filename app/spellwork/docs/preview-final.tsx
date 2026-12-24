"use client";
import { useState } from "react";
import { SpellworkAttachment } from "@/registry/default/spellwork-attachment/spellwork-attachment";
import { SpellworkBubble } from "@/registry/default/spellwork-bubble/spellwork-bubble";
import { SpellworkButtonGroup } from "@/registry/default/spellwork-button-group/spellwork-button-group";
import { SpellworkCalendar } from "@/registry/default/spellwork-calendar/spellwork-calendar";
import { SpellworkCarousel } from "@/registry/default/spellwork-carousel/spellwork-carousel";
import { SpellworkChart } from "@/registry/default/spellwork-chart/spellwork-chart";
import { SpellworkCodeBlock } from "@/registry/default/spellwork-code-block/spellwork-code-block";
import { SpellworkCombobox } from "@/registry/default/spellwork-combobox/spellwork-combobox";
import { SpellworkCommand } from "@/registry/default/spellwork-command/spellwork-command";
import { SpellworkContextMenu } from "@/registry/default/spellwork-context-menu/spellwork-context-menu";
import { SpellworkDirection } from "@/registry/default/spellwork-direction/spellwork-direction";
import { SpellworkField } from "@/registry/default/spellwork-field/spellwork-field";
import { SpellworkHoverCard } from "@/registry/default/spellwork-hover-card/spellwork-hover-card";
import { SpellworkInputGroup } from "@/registry/default/spellwork-input-group/spellwork-input-group";
import { SpellworkInputOtp } from "@/registry/default/spellwork-input-otp/spellwork-input-otp";
import { SpellworkItem } from "@/registry/default/spellwork-item/spellwork-item";
import { SpellworkLabel } from "@/registry/default/spellwork-label/spellwork-label";
import { SpellworkMarker } from "@/registry/default/spellwork-marker/spellwork-marker";
import { SpellworkMenubar } from "@/registry/default/spellwork-menubar/spellwork-menubar";
import { SpellworkMessage } from "@/registry/default/spellwork-message/spellwork-message";
import { SpellworkMessageScroller } from "@/registry/default/spellwork-message-scroller/spellwork-message-scroller";
import { SpellworkNativeSelect } from "@/registry/default/spellwork-native-select/spellwork-native-select";
import { SpellworkNavigationMenu } from "@/registry/default/spellwork-navigation-menu/spellwork-navigation-menu";
import { SpellworkQuestionnaire } from "@/registry/default/spellwork-questionnaire/spellwork-questionnaire";
import { SpellworkResizable } from "@/registry/default/spellwork-resizable/spellwork-resizable";
import { SpellworkScrollArea } from "@/registry/default/spellwork-scroll-area/spellwork-scroll-area";
import { SpellworkSheet } from "@/registry/default/spellwork-sheet/spellwork-sheet";
import { SpellworkSidebar } from "@/registry/default/spellwork-sidebar/spellwork-sidebar";
import { SpellworkTrace } from "@/registry/default/spellwork-trace/spellwork-trace";
import { SpellworkTypography } from "@/registry/default/spellwork-typography/spellwork-typography";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { SpellworkAvatar } from "@/registry/default/spellwork-avatar/spellwork-avatar";
import type { Slug } from "./catalog";
import s from "./docs.module.css";
import { avatarPhotos } from "../portraits";

const art = "/spellwork/art/";
const directory = [
	{ label: "North cabinet", value: "north" },
	{ label: "West workshop", value: "west" },
	{ label: "South archive", value: "south" },
];
const messages = [
	["Alma Vesper", "09:40", "The west stairs are clear.", "alma"],
	["Elias Thorn", "09:44", "I left the lens in the observatory.", "elias"],
	["Alma Vesper", "09:49", "Found it. The glass needs a new mount.", "alma"],
	["Elias Thorn", "10:02", "I’ll add that to the report.", "elias"],
] as const;
const overview = "/spellwork/docs/coverage";
const reports = "/spellwork/docs/data-table";
const passages = [
	"Lower archive",
	"Copper stair",
	"Observatory",
	"North cabinet",
	"West workshop",
	"Glasshouse",
	"Owl loft",
	"South gallery",
];
function Plate({
	file,
	alt,
	title,
}: {
	file: string;
	alt: string;
	title: string;
}) {
	return (
		<figure>
			<img src={art + file + ".webp"} alt={alt} />
			<figcaption>{title}</figcaption>
		</figure>
	);
}
export function PreviewFinal({ slug }: { slug: Slug }) {
	const [result, setResult] = useState(""),
		[date, setDate] = useState<Date>(),
		[shelf, setShelf] = useState<string>(),
		[count, setCount] = useState(3);
	const action = (id: string, label: string) => ({
		id,
		label,
		onSelect: () => setResult(label + " selected."),
	});
	let demo;
	switch (slug) {
		case "attachment":
			demo = (
				<div className={s.specimen}>
					<SpellworkAttachment
						name="Observatory elevation"
						detail="WebP image"
						href={art + "observatory.webp"}
						image={art + "observatory.webp"}
					/>
					<SpellworkAttachment
						name="Survey notes"
						detail="Draft · not shared"
					/>
				</div>
			);
			break;
		case "bubble":
			demo = (
				<div className={s.specimen}>
					<SpellworkBubble>Is the observatory open?</SpellworkBubble>
					<SpellworkBubble align="end" tone="muted">
						Only until midnight.
					</SpellworkBubble>
				</div>
			);
			break;
		case "button-group":
			demo = (
				<SpellworkButtonGroup label="Draft actions">
					<SpellworkButton
						quiet
						onClick={action("save", "Save draft").onSelect}
					>
						Save draft
					</SpellworkButton>
					<SpellworkButton
						quiet
						onClick={action("preview", "Preview report").onSelect}
					>
						Preview report
					</SpellworkButton>
				</SpellworkButtonGroup>
			);
			break;
		case "calendar":
			demo = (
				<SpellworkCalendar
					aria-label="Review schedule"
					mode="single"
					fixedWeeks
					selected={date}
					onSelect={(date) => {
						setDate(date);
						setResult(
							date
								? date.toLocaleDateString("en-GB", { dateStyle: "long" })
								: "No date chosen.",
						);
					}}
				/>
			);
			break;
		case "carousel":
			demo = (
				<div className={s.specimen}>
					<SpellworkCarousel
						label="Expedition plates"
						slides={[
							{
								id: "cover",
								content: (
									<Plate
										file="observatory"
										alt="A stone observatory with a brass dome and lit windows under a full moon"
										title="Plate I · Observatory"
									/>
								),
							},
							{
								id: "atlas",
								content: (
									<Plate
										file="atlas"
										alt="A folded floor plan on a desk, weighed down by a compass, dividers and a candle"
										title="Plate II · Passage chart"
									/>
								),
							},
							{
								id: "lantern",
								content: (
									<Plate
										file="lantern"
										alt="A lit brass lantern on a desk in front of old books"
										title="Plate III · Survey lantern"
									/>
								),
							},
						]}
					/>
				</div>
			);
			break;
		case "chart":
			demo = (
				<div className={s.specimen}>
					<SpellworkChart
						title="Reports filed this week"
						series={[
							{ label: "North", value: 14 },
							{ label: "West", value: 8 },
							{ label: "South", value: 27 },
							{ label: "East", value: 16 },
						]}
					/>
				</div>
			);
			break;
		case "code-block":
			demo = (
				<div className={s.specimen}>
					<SpellworkCodeBlock
						label="Registry command"
						code="npx shadcn@latest add @wizardcn/spellwork-button"
					/>
				</div>
			);
			break;
		case "combobox":
			demo = (
				<div className={s.specimen}>
				<SpellworkCombobox
					label="Choose a cabinet"
					options={directory}
					value={shelf}
					onValueChange={setShelf}
				/>
				</div>
			);
			break;
		case "command":
			demo = (
				<SpellworkCommand
					label="Search report actions"
					actions={[
						action("open", "Open inventory"),
						action("export", "Export report"),
						action("audit", "Review activity"),
					]}
				/>
			);
			break;
		case "context-menu":
			demo = (
				<div className={s.specimen}>
					<SpellworkContextMenu
						label="Night inventory actions"
						items={[
							action("copy", "Copy reference"),
							action("archive", "Archive report"),
						]}
					>
						Night inventory · Right-click or press Shift + F10
					</SpellworkContextMenu>
				</div>
			);
			break;
		case "direction":
			demo = (
				<div className={s.specimen}>
					<SpellworkDirection dir="rtl">
						<SpellworkItem
							title="الأرشيف"
							description="ملاحظات المرصد"
							media={
								<SpellworkAvatar
									src={avatarPhotos.alma.src}
									name="Alma Vesper"
								/>
							}
						/>
					</SpellworkDirection>
				</div>
			);
			break;
		case "field":
			demo = (
				<div className={s.specimen}>
					<SpellworkField
						label="Report title"
						description="Shown on the archive search page."
					>
						{(binding) => (
							<input {...binding} name="title" placeholder="Night inventory" />
						)}
					</SpellworkField>
					<SpellworkField label="Reference" error="Use a unique reference.">
						{(binding) => (
							<input {...binding} name="ref" defaultValue="ARC-001" />
						)}
					</SpellworkField>
				</div>
			);
			break;
		case "hover-card":
			demo = (
				<SpellworkHoverCard
					label="Preview the observatory plate"
					href={art + "observatory.webp"}
				>
					<img className={s.hoverPlate} src={art + "observatory.webp"} alt="" />
					<strong>Observatory elevation</strong>
					<p>
						The north tower and its brass dome by moonlight. Open the full illustration from the
						link.
					</p>
				</SpellworkHoverCard>
			);
			break;
		case "input-group":
			demo = (
				<div className={s.specimen}>
					<SpellworkInputGroup
						name="handle"
						label="Cabinet handle"
						prefix="@"
						placeholder="night-archive"
					/>
					<SpellworkInputGroup
						name="quota"
						label="Storage quota (GB)"
						type="number"
						suffix="GB"
						defaultValue={12}
					/>
				</div>
			);
			break;
		case "input-otp":
			demo = (
				<SpellworkInputOtp
					label="Verification code"
					name="code"
					length={6}
					onComplete={() => setResult("Six digits entered.")}
					onChange={() => setResult("")}
				/>
			);
			break;
		case "item":
			demo = (
				<div className={s.specimen}>
					<SpellworkItem
						title="Alma Vesper"
						description="North archive · Editor"
						media={
							<SpellworkAvatar
								name="Alma Vesper"
								src={avatarPhotos.alma.src}
							/>
						}
						action={<a href={reports}>Reports</a>}
					/>
				</div>
			);
			break;
		case "label":
			demo = (
				<div className={s.specimen}>
					<div className="spellwork-ui">
						<div className="field">
							<SpellworkLabel htmlFor="demo-title">Report title</SpellworkLabel>
							<div className="sw-field-control">
								<input id="demo-title" placeholder="Night inventory" />
							</div>
						</div>
					</div>
				</div>
			);
			break;
		case "marker":
			demo = (
				<p>
					The <SpellworkMarker>observatory survey</SpellworkMarker> is ready.
					The <SpellworkMarker tone="lilac">west stair</SpellworkMarker> still
					needs review.
				</p>
			);
			break;
		case "menubar":
			demo = (
				<SpellworkMenubar
					label="Archive actions"
					menus={[
						{
							id: "file",
							label: "File",
							items: [
								action("save", "Save report"),
								action("export", "Export report"),
							],
						},
						{
							id: "view",
							label: "View",
							items: [
								action("activity", "Show activity"),
								action("history", "Show history"),
							],
						},
					]}
				/>
			);
			break;
		case "message":
			demo = (
				<div className={s.specimen}>
					{messages.slice(0, 2).map(([author, time, body, file], i) => (
						<SpellworkMessage
							key={time}
							author={author}
							timestamp={time}
							avatar={
								avatarPhotos[file].src
							}
							align={i === 1 ? "end" : "start"}
						>
							{body}
						</SpellworkMessage>
					))}
				</div>
			);
			break;
		case "message-scroller":
			demo = (
				<div className={s.specimen}>
					<SpellworkMessageScroller height="10rem">
						{messages.slice(0, count).map(([author, time, body, file]) => (
							<SpellworkMessage
								key={time}
								author={author}
								timestamp={time}
								avatar={
									avatarPhotos[file].src
								}
							>
								{body}
							</SpellworkMessage>
						))}
					</SpellworkMessageScroller>
					<SpellworkButton
						quiet
						disabled={count >= messages.length}
						onClick={() => setCount(count + 1)}
					>
						Reveal next message
					</SpellworkButton>
				</div>
			);
			break;
		case "native-select":
			demo = (
				<div className={s.specimen}>
					<SpellworkNativeSelect
						label="Cabinet"
						name="cabinet"
						defaultValue="west"
					>
						{directory.map((item) => (
							<option key={item.value} value={item.value}>
								{item.label}
							</option>
						))}
					</SpellworkNativeSelect>
				</div>
			);
			break;
		case "navigation-menu":
			demo = (
				<SpellworkNavigationMenu
					label="Archive navigation"
					items={[
						{ href: "/spellwork/docs", label: "Catalog" },
						{
							id: "reports",
							label: "Reporting",
							links: [
								{
									href: reports,
									label: "Data table",
									description: "Sort and filter reports.",
								},
								{
									href: overview,
									label: "Coverage",
									description: "Browse the full catalog.",
								},
							],
						},
					]}
				/>
			);
			break;
		case "questionnaire":
			demo = (
				<div className={s.specimen}>
					<SpellworkQuestionnaire
						questions={[
							{
								id: "shelf",
								label: "Which cabinet did you survey?",
								type: "single",
								options: directory,
							},
							{
								id: "notes",
								label: "What should the next reviewer know?",
								type: "text",
								optional: true,
							},
						]}
						onComplete={() => setResult("Sample answers submitted.")}
					/>
				</div>
			);
			break;
		case "resizable":
			demo = (
				<div className={s.specimen}>
					<SpellworkResizable
						first={<strong>Report index</strong>}
						second={<p>Night inventory · 14 pages</p>}
					/>
				</div>
			);
			break;
		case "scroll-area":
			demo = (
				<div className={s.specimen}>
					<SpellworkScrollArea label="Passage index" height="9rem">
						{passages.map((p) => (
							<div key={p}>{p}</div>
						))}
					</SpellworkScrollArea>
				</div>
			);
			break;
		case "sheet":
			demo = (
				<SpellworkSheet
					side="bottom"
					title="Report filters"
					openLabel="Show filters"
					closeLabel="Done"
				>
					<p>Review the available archive filters.</p>
				</SpellworkSheet>
			);
			break;
		case "sidebar":
			demo = (
				<SpellworkSidebar
					label="Archive workspace"
					groups={[
						{
							label: "Records",
							links: [
								{ label: "Reports", href: reports },
								{ label: "Component coverage", href: overview },
							],
						},
						{
							label: "Workspace",
							links: [
								{
									label: "Sidebar specimen",
									href: "/spellwork/docs/sidebar",
									current: true,
								},
							],
						},
					]}
				/>
			);
			break;
		case "trace":
			demo = (
				<div className={s.specimen}>
					<SpellworkTrace
						steps={[
							{
								id: "read",
								title: "Read report",
								status: "done",
								detail: "14 pages reviewed.",
							},
							{
								id: "stamp",
								title: "Validate archive seal",
								status: "running",
							},
							{ id: "index", title: "Update the catalog", status: "waiting" },
						]}
					/>
				</div>
			);
			break;
		case "typography":
			demo = (
				<div className={s.specimen}>
					<SpellworkTypography as="h3" variant="display">
						Field notes
					</SpellworkTypography>
					<SpellworkTypography variant="lead">
						The observatory, after midnight.
					</SpellworkTypography>
					<SpellworkTypography as="blockquote" variant="quote">
						Keep a record of what the light reveals.
					</SpellworkTypography>
					<SpellworkTypography as="small" variant="caption">
						Volume II · Plate 03
					</SpellworkTypography>
				</div>
			);
			break;
		default:
			return null;
	}
	return (
		<div className={s.finalSpecimen}>
			{demo}
			{result && (
				<p role="status" className={s.status}>
					{result}
				</p>
			)}
		</div>
	);
}
