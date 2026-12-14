"use client";
import { DirectionProvider } from "@radix-ui/react-direction";
import type { ReactNode } from "react";
export function SpellworkDirection({
	dir,
	children,
}: {
	dir: "ltr" | "rtl";
	children: ReactNode;
}) {
	return (
		<DirectionProvider dir={dir}>
			<div dir={dir}>{children}</div>
		</DirectionProvider>
	);
}
