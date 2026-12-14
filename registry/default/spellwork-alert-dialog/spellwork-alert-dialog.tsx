"use client";
import { useEffect, useRef, useState } from "react";
import { PanelEngraving } from "../spellwork-core/panel";
import * as AlertDialog from "@radix-ui/react-alert-dialog";
import { SpellworkButton } from "../spellwork-button/spellwork-button";
import { useSpark } from "../spellwork-core/runtime";

export function SpellworkAlertDialog({
	title,
	description,
	openLabel,
	cancelLabel = "Cancel",
	actionLabel = "Confirm",
	onConfirm,
	container,
	dismissOnOutside = true,
}: {
	title: string;
	description: string;
	openLabel: string;
	cancelLabel?: string;
	actionLabel?: string;
	onConfirm: () => void;
	container?: HTMLElement | null;
	dismissOnOutside?: boolean;
}) {
	const [open, setOpen] = useState(false);
	const fx = useSpark();
	const panel = useRef<HTMLDivElement>(null);
	useEffect(() => {
		if (!open || !dismissOnOutside) return;
		let outside = false;
		const isOutside = (event: PointerEvent | MouseEvent) =>
			!!panel.current && !event.composedPath().includes(panel.current);
		const start = (event: PointerEvent) => {
			outside = event.isPrimary && event.button === 0 && isOutside(event);
		};
		const cancel = () => {
			outside = false;
		};
		const dismiss = (event: MouseEvent) => {
			if (!outside || event.detail === 0 || !isOutside(event)) return;
			event.preventDefault();
			event.stopPropagation();
			setOpen(false);
		};
		window.addEventListener("pointerdown", start, true);
		window.addEventListener("pointercancel", cancel, true);
		window.addEventListener("click", dismiss, true);
		return () => {
			window.removeEventListener("pointerdown", start, true);
			window.removeEventListener("pointercancel", cancel, true);
			window.removeEventListener("click", dismiss, true);
		};
	}, [open, dismissOnOutside]);
	return (
		<AlertDialog.Root open={open} onOpenChange={setOpen}>
			<AlertDialog.Trigger asChild>
				<SpellworkButton quiet>{openLabel}</SpellworkButton>
			</AlertDialog.Trigger>
			<AlertDialog.Portal container={container}>
				<div className="spellwork-ui">
					<AlertDialog.Overlay className="sw-dialog-overlay" />
					<AlertDialog.Content
						ref={panel}
						className="sw-surface sw-confirm"
						onOpenAutoFocus={(e) =>
							fx.current?.(e.currentTarget as HTMLElement, "seal")
						}
					>
						<header className="charm-panel-heading">
							<PanelEngraving warning />
							<AlertDialog.Title className="sw-title">
								{title}
							</AlertDialog.Title>
							<AlertDialog.Description className="sw-muted">
								{description}
							</AlertDialog.Description>
						</header>
						<footer className="charm-panel-actions">
							<AlertDialog.Cancel asChild>
								<SpellworkButton quiet>{cancelLabel}</SpellworkButton>
							</AlertDialog.Cancel>
							<AlertDialog.Action asChild>
								<SpellworkButton onClick={onConfirm}>
									{actionLabel}
								</SpellworkButton>
							</AlertDialog.Action>
						</footer>
					</AlertDialog.Content>
				</div>
			</AlertDialog.Portal>
		</AlertDialog.Root>
	);
}
