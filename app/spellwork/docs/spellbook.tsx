"use client";
import { lazy, Suspense, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import s from "./spellbook.module.css";
const Reader = lazy(() => import("./book-reader"));

/** Opens the whole catalog as a book, at this component. */
export function Spellbook({ number }: { number: number }) {
	const [open, setOpen] = useState(false);
	return (
		<Dialog.Root open={open} onOpenChange={setOpen}>
			<Dialog.Trigger asChild>
				<SpellworkButton quiet>Read as a book</SpellworkButton>
			</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Overlay className={s.overlay} />
				<Dialog.Content
					className={s.modal}
					aria-describedby={undefined}
					data-reader=""
					onKeyDown={(event) => {
						if (
							!event.defaultPrevented &&
							event.currentTarget.contains(event.target as Node) &&
							!(event.target as Element).closest("[data-preview]") &&
							["ArrowRight", "ArrowLeft"].includes(event.key)
						) {
							event.preventDefault();
							event.currentTarget
								.querySelector<HTMLButtonElement>(
									event.key === "ArrowRight"
										? "[data-turn='next']"
										: "[data-turn='prev']",
								)
								?.click();
						}
					}}
				>
					<Dialog.Title className={s.hidden}>Spellbook</Dialog.Title>
					<Dialog.Close className={s.close} aria-label="Close spellbook">
						<svg
							aria-hidden="true"
							viewBox="0 0 24 24"
							width="22"
							height="22"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.7"
						>
							<path d="M5 5L19 19M19 5L5 19" />
						</svg>
					</Dialog.Close>
					<Suspense fallback={<p role="status">Opening the book…</p>}>
						<Reader initial={number - 1} />
					</Suspense>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
