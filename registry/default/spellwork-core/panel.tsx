"use client";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { useSpark } from "./runtime";

export type SpellworkPanelProps = {
	title: string;
	description?: string;
	children?: ReactNode;
	footerActions?: ReactNode;
	dismissOnOutside?: boolean;
	openLabel?: string;
	closeLabel?: string;
	renderButton?: (props: {
		children: ReactNode;
		onClick: () => void;
	}) => ReactNode;
};

export function Panel({
	title,
	description,
	children,
	footerActions,
	dismissOnOutside = true,
	drawer,
	side = "end",
	openLabel = "Open",
	closeLabel = "Close",
	renderButton,
}: SpellworkPanelProps & {
	drawer?: boolean;
	side?: "start" | "end" | "bottom";
}) {
	const id = useId(),
		source = useRef<HTMLElement | null>(null),
		dialog = useRef<HTMLDialogElement>(null);
	const latch = useRef<HTMLDivElement>(null);
	const downOutside = useRef(false);
	const fx = useSpark();
	useEffect(() => {
		let mounted = true;
		let art: Element | undefined;
		import("./generated/charm-entrances.js").then(({ mountEntrance }) => {
			const panel = dialog.current;
			if (mounted && panel) {
				mountEntrance(panel, drawer ? "rails" : "seal");
				art = panel.querySelector(".entrance-art") ?? undefined;
			}
		});
		return () => {
			mounted = false;
			art?.remove();
		};
	}, [drawer]);
	const open = () => {
		const panel = dialog.current;
		if (!panel || panel.open) return;
		source.current =
			document.activeElement instanceof HTMLElement
				? document.activeElement
				: null;
		panel.showModal();
		const box = latch.current?.getBoundingClientRect(),
			bounds = panel.getBoundingClientRect();
		if (!drawer)
			fx.current?.(panel, "seal", {
				origin: box
					? {
							x: box.left - bounds.left + box.width / 2,
							y: box.top - bounds.top + box.height / 2,
						}
					: undefined,
			});
	};
	return (
		<div className="spellwork-ui">
			{renderButton ? (
				renderButton({ children: openLabel, onClick: open })
			) : (
				<button type="button" onClick={open}>
					{openLabel}
				</button>
			)}
			<dialog
				ref={dialog}
				className={drawer ? "charm-panel charm-drawer" : "charm-panel"}
				data-side={drawer ? side : undefined}
				aria-labelledby={id}
				aria-describedby={description ? id + "-description" : undefined}
				onPointerDown={(event) => {
					const r = event.currentTarget.getBoundingClientRect();
					downOutside.current =
						event.target === event.currentTarget &&
						(event.clientX < r.left ||
							event.clientX > r.right ||
							event.clientY < r.top ||
							event.clientY > r.bottom);
				}}
				onPointerCancel={() => {
					downOutside.current = false;
				}}
				onClick={(event) => {
					if (
						dismissOnOutside &&
						downOutside.current &&
						event.target === event.currentTarget
					) {
						const r = event.currentTarget.getBoundingClientRect();
						if (
							event.clientX < r.left ||
							event.clientX > r.right ||
							event.clientY < r.top ||
							event.clientY > r.bottom
						)
							event.currentTarget.close();
					}
					downOutside.current = false;
				}}
				onClose={() => source.current?.focus({ preventScroll: true })}
			>
				<header className="charm-panel-heading">
					<PanelEngraving drawer={drawer} />
					<div className="panel-latch" ref={latch} aria-hidden="true">
						<svg viewBox="0 0 24 24">
							<path d="M9 10a3 3 0 1 1 6 0c0 1.2-.5 2-1.3 2.6L16 18H8l2.3-5.4A3 3 0 0 1 9 10Z" />
						</svg>
					</div>
					<h2 id={id}>{title}</h2>
					{description && <p id={id + "-description"}>{description}</p>}
				</header>
				<div className="charm-panel-body">{children}</div>
				<footer className="charm-panel-actions">
					{renderButton ? (
						renderButton({
							children: closeLabel,
							onClick: () => dialog.current?.close(),
						})
					) : (
						<button type="button" onClick={() => dialog.current?.close()}>
							{closeLabel}
						</button>
					)}
					{footerActions}
				</footer>
			</dialog>
		</div>
	);
}
export function PanelEngraving({
	drawer = false,
	warning = false,
}: {
	drawer?: boolean;
	warning?: boolean;
}) {
	return (
		<svg
			aria-hidden="true"
			className="charm-panel-engraving"
			data-engraving={warning ? "warning" : drawer ? "drawer" : "seal"}
			viewBox="0 0 240 160"
			fill="none"
		>
			{drawer ? (
				<>
					<path d="M37 145C78 93 141 87 197 8C172 82 114 121 37 145ZM37 145C95 114 134 76 197 8M90 123l-7-23m35 8-7-24m33 7-5-26m28 3-3-24" />
					<path d="M43 40v16m-8-8h16m162 68v24m-12-12h24M99 23v10m-5-5h10M183 115l-36 28" />
				</>
			) : (
				<>
					<circle cx="158" cy="72" r="63" />
					<circle cx="158" cy="72" r="52" strokeDasharray="2 5" />
					<ellipse
						cx="158"
						cy="72"
						rx="77"
						ry="35"
						transform="rotate(-32 158 72)"
					/>
					<path
						d={
							warning
								? "M158 35l34 61h-68zM158 55v20m0 8v3"
								: "M158 30q0 42 42 42-42 0-42 42 0-42-42-42 42 0 42-42Z"
						}
					/>
					<path d="M83 115v16m-8-8h16M52 72v20M42 82h20M222 31v14m-7-7h14" />
				</>
			)}
		</svg>
	);
}
