"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { SpellworkAlert } from "@/registry/default/spellwork-alert/spellwork-alert";
import { SpellworkBadge } from "@/registry/default/spellwork-badge/spellwork-badge";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { SpellworkChart } from "@/registry/default/spellwork-chart/spellwork-chart";
import { SpellworkCodeBlock } from "@/registry/default/spellwork-code-block/spellwork-code-block";
import { SpellworkDataTable } from "@/registry/default/spellwork-data-table/spellwork-data-table";
import { SpellworkDialog } from "@/registry/default/spellwork-dialog/spellwork-dialog";
import { SpellworkInput } from "@/registry/default/spellwork-input/spellwork-input";
import { SpellworkSelect } from "@/registry/default/spellwork-select/spellwork-select";
import { SpellworkSwitch } from "@/registry/default/spellwork-switch/spellwork-switch";
import { SpellworkTabs } from "@/registry/default/spellwork-tabs/spellwork-tabs";
import { FolioLine } from "./folio-gallery";
import { useFolioMotion } from "./folio-motion";
import { ChapterMagic } from "./chapter-magic";
import { FolioSpellglass } from "./folio-spellglass";
import { FolioSpecimen } from "./folio-specimens";
import s from "./folio-chapters.module.css";

type Beat = {
	id: string;
	tab: string;
	lines: readonly [string, string];
	description: string;
	demo: ReactNode;
};

function Chapter({
	id, label, title, tone, beats, toolbar,
}: {
	id: string;
	label: string;
	title: string;
	tone: "workbench" | "archive" | "install";
	beats: readonly Beat[];
	toolbar?: ReactNode;
}) {
	const root = useRef<HTMLElement>(null);
	const panel = useRef<HTMLDivElement>(null);
	const activeId = useRef(beats[0].id);
	const beatIds = useRef(beats.map((beat) => beat.id));
	const [active, setActive] = useState(beats[0].id);
	const { enabled } = useFolioMotion();
	const beat = beats.find((item) => item.id === active) ?? beats[0];
	function pick(next: string) {
		activeId.current = next;
		setActive(next);
	}

	useEffect(() => {
		const host = root.current;
		if (!host || !enabled) return;
		const motion = matchMedia("(prefers-reduced-motion: no-preference)");
		const desktop = matchMedia("(min-width: 900px) and (min-height: 730px)");
		let cleanup: (() => void) | undefined;
		let generation = 0;
		const setup = async () => {
			const run = ++generation;
			cleanup?.();
			cleanup = undefined;
			if (!motion.matches) return;
			const [{ gsap }, { ScrollTrigger }] = await Promise.all([
				import("gsap"), import("gsap/ScrollTrigger"),
			]);
			if (generation !== run) return;
			gsap.registerPlugin(ScrollTrigger);
			const stage = host.querySelector<HTMLElement>("[data-chapter-stage]");
			if (!stage) return;
			const canPin = desktop.matches;
			host.dataset.motion = "";
			// Set the footprint before ScrollTrigger measures the end point.
			if (canPin) host.dataset.directed = "";
			const visual = host.querySelector("[data-chapter-visual]");
			const words = Array.from(host.querySelectorAll<HTMLElement>("[data-chapter-heading] [data-folio-word]"));
			const context = gsap.context(() => {
				if (visual) gsap.fromTo(visual, { xPercent: -14, yPercent: 9, rotate: -9 }, {
					xPercent: 10, yPercent: -14, rotate: 12, ease: "none",
					scrollTrigger: {
						trigger: host, start: "top bottom", end: "bottom top", scrub: .6,
					},
				});
				const preview = panel.current;
				if (preview && canPin) {
					const from = tone === "archive"
						? { x: 54, y: 12, scale: .96 }
						: tone === "install"
							? { x: 0, y: 56, scale: .92 }
							: { x: -47, y: 34, scale: .96 };
					gsap.fromTo(preview, from, {
						x: 0, y: 0, scale: 1, ease: "power1.out",
						scrollTrigger: {
							trigger: host, start: "top 89%",
							end: () => `top ${getComputedStyle(stage).top}`, scrub: .42,
						},
					});
				}
				ScrollTrigger.create({
					trigger: stage,
					start: "top 84%",
					onEnter: () => gsap.fromTo(words, { yPercent: 95 }, {
						yPercent: 0, duration: .7, stagger: .045,
						clearProps: "transform", ease: "power3.out", overwrite: true,
					}),
				});
				if (!canPin) return;
				let last = -1;
				ScrollTrigger.create({
					trigger: host,
					start: () => `top ${getComputedStyle(stage).top}`,
					end: "bottom bottom",
					onUpdate: ({ progress }) => {
						host.style.setProperty("--chapter-progress", progress.toFixed(3));
						const ids = beatIds.current;
						const step = Math.min(ids.length - 1, Math.floor(progress * ids.length));
						if (step === last) return;
						// Tabs, native dialogs, and text inputs can own the next action.
						// Never unmount the panel under the user's active control.
						if (panel.current?.contains(document.activeElement)) return;
						last = step;
						if (activeId.current !== ids[step]) {
							activeId.current = ids[step];
							setActive(ids[step]);
						}
					},
				});
			}, host);
			ScrollTrigger.refresh(true);
			cleanup = () => {
				context.revert();
				delete host.dataset.directed;
				delete host.dataset.motion;
				host.style.removeProperty("--chapter-progress");
				ScrollTrigger.refresh(true);
			};
		};
		const update = () => { void setup().catch(() => undefined); };
		motion.addEventListener("change", update);
		desktop.addEventListener("change", update);
		update();
		return () => {
			generation++;
			motion.removeEventListener("change", update);
			desktop.removeEventListener("change", update);
			cleanup?.();
		};
	}, [enabled, tone]);

	return (
		<section id={id} ref={root} className={s.chapter} data-tone={tone} aria-labelledby={`${id}-heading`} data-folio-surface={tone === "archive" ? "paper" : "ink"}>
			<h2 id={`${id}-heading`} className={s.screenReader}>{title}</h2>
			<div className={s.stage} data-chapter-stage="">
				{tone === "workbench" && (
					<>
						<div className={s.decor} data-chapter-visual="" aria-hidden="true">
							<div /><div /><div />
						</div>
						<ChapterMagic key={beat.id} />
					</>
				)}
				<div className={s.layout}>
					<div className={s.copy} key={beat.id}>
						<p className={s.kicker}>{label}</p>
						<h3 data-chapter-heading="" aria-label={beat.lines.join(" ")}>
							{beat.lines.map((line) => <FolioLine key={line} text={line} />)}
						</h3>
						<p>{beat.description}</p>
					</div>
					<div className={s.panel} ref={panel} data-folio-receiver={tone === "workbench" ? "" : undefined}>
						{toolbar && <div className={s.toolbar}>{toolbar}</div>}
						<SpellworkTabs label={`${title} demos`} variant="engraved" value={active} onValueChange={pick}
							tabs={beats.map(({ id, tab, demo }) => ({ value: id, label: tab, content: <div className={s.demo}>{demo}</div> }))} />
					</div>
				</div>
			</div>
		</section>
	);
}

function Workbench() {
	const [workspace, setWorkspace] = useState("Night archive");
	const [digest, setDigest] = useState(true);
	const [needsReview, setNeedsReview] = useState(true);
	const settings = (
		<SpellworkDialog title="Archive settings" description={workspace || "Untitled workspace"} openLabel="Open settings" closeLabel="Done">
			<SpellworkSwitch checked={needsReview} onChange={(e) => setNeedsReview(e.currentTarget.checked)}>Require review</SpellworkSwitch>
		</SpellworkDialog>
	);
	return (
		<Chapter id="specimens" label="THE WORKBENCH" title="Build an interface" tone="workbench" beats={[
			{ id: "input", tab: "Fields", lines: ["Start with", "a real input."], description: "Name the workspace and set a preference. The next steps use the values from this form.", demo: (
				<div className={s.controls}>
					<SpellworkInput label="Workspace name" value={workspace} onChange={(e) => setWorkspace(e.currentTarget.value)} />
					<SpellworkSwitch checked={digest} onChange={(e) => setDigest(e.currentTarget.checked)}>Weekly digest</SpellworkSwitch>
					{settings}
				</div>
			) },
			{ id: "dialog", tab: "Dialog", lines: ["Open a layer.", "Keep your place."], description: "Open the settings dialog and change the review switch. Escape closes the layer and returns focus to the trigger.", demo: (
				settings
			) },
			{ id: "alert", tab: "Feedback", lines: ["Show what", "changed."], description: "An alert reflects the choices you made in the form and dialog. Nothing is submitted.", demo: (
				<SpellworkAlert title={workspace.trim() || "Untitled workspace"} tone={needsReview ? "info" : "success"}>
					{digest ? "Weekly digest is on." : "Weekly digest is off."} {needsReview ? "Review is required." : "Review is optional."}
				</SpellworkAlert>
			) },
		]} />
	);
}

const reports = [
	{ id: "A1", name: "Midnight inventory", status: "Reviewed", pages: 18 },
	{ id: "A2", name: "Glass cabinet", status: "Draft", pages: 8 },
	{ id: "A3", name: "Observatory notes", status: "Reviewed", pages: 12 },
	{ id: "A4", name: "Greenhouse register", status: "Draft", pages: 21 },
	{ id: "A5", name: "Owlery deliveries", status: "Reviewed", pages: 5 },
];
const statuses = ["All reports", "Reviewed", "Draft"] as const;

function Archive() {
	const [status, setStatus] = useState<string>(statuses[0]);
	const rows = status === statuses[0] ? reports : reports.filter((report) => report.status === status);
	return (
		<Chapter id="archive-preview" label="THE ARCHIVE" title="Read the archive" tone="archive"
			toolbar={<SpellworkSelect label="Report status" name="report-status" options={statuses.map((label) => ({ label, value: label }))} defaultValue={statuses[0]} onValueChange={setStatus} />}
			beats={[
				{ id: "ledger", tab: "Ledger", lines: ["Find the", "right record."], description: "Filter by status, search the ledger, or sort by page count. This is the data table from the registry on sample reports.", demo: (
					<SpellworkDataTable caption="Sample report ledger" searchLabel="Search reports" rows={rows}
						pageSize={3} rowKey={(row) => row.id}
						columns={[
							{ id: "name", label: "Report", value: (row) => row.name },
							{ id: "status", label: "Status", value: (row) => row.status, render: (row) => <SpellworkBadge tone={row.status === "Reviewed" ? "success" : "neutral"}>{row.status}</SpellworkBadge> },
							{ id: "pages", label: "Pages", value: (row) => row.pages },
						]} />
				) },
				{ id: "chart", tab: "Chart", lines: ["Same reports.", "Clearer picture."], description: "Switch from the ledger to a chart. The status filter still applies, so both views are looking at the same set of reports.", demo: (
					<SpellworkChart title="Pages per report" series={rows.map((row) => ({ label: row.name, value: row.pages }))} />
				) },
			]} />
	);
}

function Installation({ origin }: { origin: string }) {
	const [base, setBase] = useState(origin);
	const [cast, setCast] = useState(false);
	useEffect(() => setBase(window.location.origin), []);
	return (
		<Chapter id="install" label="TAKE THE SOURCE" title="Install the source" tone="install" beats={[
			{ id: "button", tab: "Button", lines: ["Take one", "component."], description: "Start with a button. The shadcn CLI puts the source in your React project, ready to edit.", demo: (
				<div className={s.controls}>
					<div className={s.buttonTrial}>
						<SpellworkButton sigil aria-pressed={cast} onClick={() => setCast(!cast)}>Preview button effect</SpellworkButton>
						{cast && <SpellworkBadge tone="success">Preview active</SpellworkBadge>}
					</div>
					<SpellworkCodeBlock label="Install Button" language="bash" code={`npx shadcn@latest add "${base}/r/spellwork-button.json"`} />
					<Link href="/spellwork/docs/button">Button docs <span aria-hidden="true">→</span></Link>
				</div>
			) },
			{ id: "dashboard", tab: "Dashboard", lines: ["Or take a", "whole workspace."], description: "Start with the archive dashboard block when you want the navigation, reporting and layout in one install.", demo: (
				<div className={s.controls}>
					<FolioSpecimen kind="chart" />
					<SpellworkCodeBlock label="Install Dashboard" language="bash" code={`npx shadcn@latest add "${base}/r/spellwork-dashboard-block.json"`} />
					<Link href="/spellwork/blocks/dashboard-01">Try the dashboard block <span aria-hidden="true">→</span></Link>
				</div>
			) },
		]} />
	);
}

export function FolioChapters({ origin }: { origin: string }) {
	return <><Workbench /><Archive /><FolioSpellglass /><Installation origin={origin} /></>;
}

export function FolioClosing() {
	const root = useRef<HTMLElement>(null);
	const { enabled } = useFolioMotion();
	useEffect(() => {
		const host = root.current;
		if (!host || !enabled) return;
		const motion = matchMedia("(prefers-reduced-motion: no-preference)");
		let generation = 0;
		let cleanup: (() => void) | undefined;
		const setup = async () => {
			const run = ++generation;
			cleanup?.();
			cleanup = undefined;
			if (!motion.matches) return;
			const [{ gsap }, { ScrollTrigger }] = await Promise.all([
				import("gsap"), import("gsap/ScrollTrigger"),
			]);
			if (generation !== run) return;
			gsap.registerPlugin(ScrollTrigger);
			const context = gsap.context(() => {
				const sheets = gsap.utils.toArray<HTMLElement>("[data-exit-sheet]", host);
				const words = gsap.utils.toArray<HTMLElement>("[data-folio-word]", host);
				gsap.fromTo(sheets, { yPercent: 70, rotate: (i) => i ? 22 : -20 }, {
					yPercent: -14, rotate: (i) => i ? -8 : 9, ease: "none",
					scrollTrigger: { trigger: host, start: "top bottom", end: "bottom 78%", scrub: .6 },
				});
				ScrollTrigger.create({
					trigger: host, start: "top 67%",
					onEnter: () => gsap.fromTo(words, { yPercent: 92 }, {
						yPercent: 0, duration: .68, stagger: .045,
						clearProps: "transform", ease: "power3.out", overwrite: true,
					}),
				});
			}, host);
			cleanup = () => context.revert();
		};
		const update = () => { void setup().catch(() => undefined); };
		motion.addEventListener("change", update);
		update();
		return () => { generation++; motion.removeEventListener("change", update); cleanup?.(); };
	}, [enabled]);
	return (
		<section className={s.closing} id="closing" aria-labelledby="final-heading" ref={root} data-folio-surface="paper">
			<div className={s.exitArt} aria-hidden="true" inert>
				<div data-exit-sheet=""><FolioSpecimen kind="calendar" /></div>
				<div data-exit-sheet=""><FolioSpecimen kind="alert" /></div>
			</div>
			<p className={s.kicker}>WIZARDCN / THE REGISTRY</p>
			<h2 id="final-heading" aria-label="Build something with character.">
				<FolioLine text="Build something" /><FolioLine text="with character." />
			</h2>
			<p>Free to use. No account needed.</p>
			<Link className={s.closingCta} href="/spellwork/docs">Explore components <span aria-hidden="true">→</span></Link>
		</section>
	);
}
