"use client";
import { addCommand } from "../../install";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SpellworkTabs } from "@/registry/default/spellwork-tabs/spellwork-tabs";
import { SpellworkToggleGroup } from "@/registry/default/spellwork-toggle-group/spellwork-toggle-group";
import { SpellworkCodeBlock } from "@/registry/default/spellwork-code-block/spellwork-code-block";
import { SpellworkKbd } from "@/registry/default/spellwork-kbd/spellwork-kbd";
import { blocks } from "./catalog";
import type { BlockFile, BlockSources } from "./sources";
import s from "./gallery.module.css";

type Block = (typeof blocks)[number];
const categories = ["All", "Featured", "Sidebar", "Login", "Signup"] as const;
const sizes = [
	{ value: "0", label: "Desktop", icon: <Icon kind="desktop" /> },
	{ value: "768", label: "Tablet", icon: <Icon kind="tablet" /> },
	{ value: "390", label: "Mobile", icon: <Icon kind="phone" /> },
];

function Icon({
	kind,
}: {
	kind: "reload" | "expand" | "open" | "desktop" | "tablet" | "phone";
}) {
	const paths = {
		reload: "M20 7v5h-5m5 0a8 8 0 1 0-2 5",
		expand: "M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6",
		open: "M13 5h6v6m0-6-9 9m7-1v6H5V7h6",
		desktop: "M3 4h18v13H3zM9 21h6m-3-4v4",
		tablet: "M6 3h12v18H6zM11 18h2",
		phone: "M8 3h8v18H8zM11.5 18h1",
	};
	return (
		<svg
			viewBox="0 0 24 24"
			width="17"
			height="17"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d={paths[kind]} />
		</svg>
	);
}

function Tool({
	children,
	label,
	onClick,
}: {
	children: ReactNode;
	label: string;
	onClick: () => void;
}) {
	return (
		<button
			type="button"
			className={s.tool}
			title={label}
			aria-label={label}
			onClick={onClick}
		>
			{children}
		</button>
	);
}

function CodeFiles({ block, files }: { block: Block; files: BlockFile[] }) {
	const config =
		"mode" in block
			? `<SpellworkAuthBlock mode="${block.mode}" variant={${block.variant}} alternativeHref="/${block.mode === "login" ? "signup" : "login"}" onEmail={authenticate} onProvider={startOAuth} />`
			: block.group === "Sidebar"
				? `<SpellworkSidebarRecipe recipe="${block.id.slice(-2)}" />`
				: null;
	const list = config ? [{ name: "usage.tsx", code: config }, ...files] : files;
	const [name, setName] = useState(list[0]?.name);
	const file = list.find((item) => item.name === name) ?? list[0];
	return (
		<div className={s.codeGrid}>
			<div className={s.files} aria-label="Source files">
				<small>Files</small>
				{list.map((item) => (
					<button
						type="button"
						key={item.name}
						aria-pressed={file?.name === item.name}
						onClick={() => setName(item.name)}
					>
						{item.name}
					</button>
				))}
			</div>
			{file && (
				<SpellworkCodeBlock
					compact
					code={file.code}
					label={file.name}
					language="tsx"
				/>
			)}
		</div>
	);
}

function useBlockPreview(block: Block, active: boolean) {
	const [width, setWidth] = useState(0),
		[room, setRoom] = useState(0),
		[revision, setRevision] = useState(0),
		[full, setFull] = useState(false);
	const stage = useRef<HTMLDivElement>(null),
		viewport = useRef<HTMLDivElement>(null);
	const src = "/spellwork-preview/" + block.id;
	useEffect(() => {
		const el = stage.current;
		if (!el) return;
		const observer = new ResizeObserver(([entry]) =>
			setRoom(Math.floor(entry.contentRect.width)),
		);
		observer.observe(el);
		const event = () =>
			setFull(document.fullscreenElement === viewport.current);
		document.addEventListener("fullscreenchange", event);
		return () => {
			observer.disconnect();
			document.removeEventListener("fullscreenchange", event);
		};
	}, [active]);
	const displayed = room ? Math.min(width || room, room) : width;
	const height =
		block.id === "dashboard-01"
			? 650
			: block.group === "Login" || block.group === "Signup"
				? 575
				: 440;
	const controls = (
		<div className={s.sizing}>
			<SpellworkToggleGroup
				label={`Viewport for ${block.title}`}
				items={sizes}
				value={[String(width)]}
				onValueChange={(values) => setWidth(Number(values[0] ?? 0))}
			/>
			<span className={s.measure}>
				{displayed ? displayed + " px" : "Responsive"}
			</span>
			<div className={s.tools}>
				<Tool
					label="Reload preview"
					onClick={() => setRevision((value) => value + 1)}
				>
					<Icon kind="reload" />
				</Tool>
				<Tool
					label="Fullscreen preview"
					onClick={async () => {
						if (document.fullscreenElement === viewport.current) {
							await document.exitFullscreen();
							return;
						}
						if (!viewport.current?.requestFullscreen) {
							window.open(src, "_blank", "noopener,noreferrer");
							return;
						}
						try {
							await viewport.current.requestFullscreen();
						} catch {
							window.open(src, "_blank", "noopener,noreferrer");
						}
					}}
				>
					<Icon kind="expand" />
				</Tool>
				<a
					className={s.tool}
					href={src}
					target="_blank"
					rel="noreferrer"
					aria-label="Open preview in a new tab"
					title="Open preview in a new tab"
				>
					<Icon kind="open" />
				</a>
			</div>
		</div>
	);
	const preview = (
		<div className={s.previewWrap}>
			<div className={s.stage} ref={stage}>
				<div
					className={s.viewport}
					ref={viewport}
					style={{ width: width || "100%", height }}
				>
					{full && (
						<div className={s.exit}>
							<Tool
								label="Exit fullscreen"
								onClick={() => document.exitFullscreen()}
							>
								<Icon kind="expand" />
							</Tool>
						</div>
					)}
					<iframe
						key={revision}
						title={block.title + " preview"}
						src={src}
						loading="lazy"
					/>
				</div>
			</div>
			{room > 420 && (
				<div className={s.resize}>
					<label>
						Resize preview{" "}
						<input
							type="range"
							min={320}
							max={room}
							value={displayed || room}
							aria-valuetext={(displayed || room) + " pixels"}
							onChange={(event) =>
								setWidth(
									event.currentTarget.valueAsNumber === room
										? 0
										: event.currentTarget.valueAsNumber,
								)
							}
						/>
					</label>
					<span>
						<SpellworkKbd>←</SpellworkKbd> <SpellworkKbd>→</SpellworkKbd>
					</span>
				</div>
			)}
		</div>
	);
	return { controls, preview };
}

export function BlockViewer({
	heading: Heading = "h2",
	block,
	files,
	origin,
}: {
	heading?: "h1" | "h2";
	block: Block;
	files: BlockFile[];
	origin: string;
}) {
	const [view, setView] = useState("preview");
	const { controls, preview } = useBlockPreview(block, view === "preview");
	return (
		<section
			className={s.block}
			id={"spellwork-" + block.id}
			aria-labelledby={"title-" + block.id}
		>
			<div className={s.head}>
				<div>
					<p>
						{block.group} <span aria-hidden="true">/</span>{" "}
						<code>{block.id}</code>
					</p>
					<Heading id={"title-" + block.id}>
						{Heading === "h1" ? block.title : <Link href={"/blocks/" + block.id}>{block.title}</Link>}
					</Heading>
					{Heading === "h1" && <p className={s.about}>{block.description}</p>}
				</div>
			</div>
			<div className={s.inspector}>
				<SpellworkTabs
					variant="ink"
					label={`View ${block.id}`}
					value={view}
					onValueChange={setView}
					toolbar={
						<div className={s.actions}>
							{view === "preview" && controls}
							<div className={s.install}>
								<SpellworkCodeBlock
									layout="command"
									language="bash"
									label={`install ${block.id}`}
									code={addCommand(block.item, origin)}
								/>
							</div>
						</div>
					}
					tabs={[
						{
							value: "preview",
							label: "Preview",
							content: preview,
						},
						{
							value: "code",
							label: "Code",
							content: <CodeFiles block={block} files={files} />,
						},
					]}
				/>
			</div>
		</section>
	);
}

export function BlockGallery({
	sources,
	origin,
}: {
	sources: BlockSources;
	origin: string;
}) {
	const [category, setCategory] = useState<(typeof categories)[number]>("All");
	const visible = blocks.filter(
		(block) => category === "All" || block.group === category,
	);
	return (
		<>
			<div className={s.categories}>
				<SpellworkToggleGroup
					label="Block categories"
					items={categories.map((label) => ({ label, value: label }))}
					value={[category]}
					onValueChange={(values) =>
						setCategory(categories.find((name) => name === values[0]) ?? "All")
					}
				/>
				<output>
					{visible.length} {visible.length === 1 ? "block" : "blocks"}
				</output>
			</div>
			<div className={s.stack}>
				{visible.map((block) => (
					<BlockViewer
						key={block.id}
						block={block}
						origin={origin}
						files={sources[block.item] ?? []}
					/>
				))}
			</div>
		</>
	);
}
