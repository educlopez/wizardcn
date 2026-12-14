"use client";
import { TransitionLink, type TransitionLinkProps } from "glimm/next";
import { usePathname } from "next/navigation";

export function SpellworkChapterLink({ href, ...props }: TransitionLinkProps) {
	const pathname = usePathname();
	return (
		<TransitionLink {...props} href={href} noTransition={pathname === href} />
	);
}
