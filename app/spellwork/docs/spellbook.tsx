"use client";
import { lazy, Suspense, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import s from "./spellbook.module.css";
import docs from "./docs.module.css";
const Reader = lazy(() => import("./book-reader"));

export function Spellbook({
	prev,
	next,
	crumb,
	intro,
	install,
	preview,
	number,
}: {
	prev?: { href: string; title: string };
	next?: { href: string; title: string };
	crumb: ReactNode;
	intro: ReactNode;
	install: ReactNode;
	preview: ReactNode;
	number: number;
}) {
	const [open, setOpen] = useState(false);
	return (
		<>
			<div className={s.toolbar}>
				{crumb}
				<Dialog.Root open={open} onOpenChange={setOpen}>
					<Dialog.Trigger asChild>
						<SpellworkButton quiet>Spellbook</SpellworkButton>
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
			</div>
			{intro}
			{preview}
			{install}
			<nav className={docs.adjacent} aria-label="Adjacent components">
				{prev && <Link href={prev.href}>← {prev.title}</Link>}
				{next && <Link href={next.href}>{next.title} →</Link>}
			</nav>
		</>
	);
}
