"use client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-json";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import { useSpellworkScroll } from "../spellwork-foundations/spellwork-scroll";
import { useSpark } from "../spellwork-core/runtime";
import "../spellwork-core/generated/spellwork.css";

function renderTokens(tokens: (string | Prism.Token)[]): ReactNode {
	return tokens.map((token, i) => {
		if (typeof token === "string") return token;
		const content = Array.isArray(token.content)
			? token.content
			: [token.content];
		return (
			<span key={i} data-token={token.type}>
				{renderTokens(content)}
			</span>
		);
	});
}

export function SpellworkCodeBlock({
	code,
	label = "Code",
	language,
	layout = "panel",
	compact = false,
}: {
	code: string;
	label?: string;
	language?: "bash" | "tsx" | "json" | "text";
	layout?: "panel" | "command";
	compact?: boolean;
}) {
	const ref = useRef<HTMLElement>(null),
		viewport = useRef<HTMLPreElement>(null);
	const frame = useRef<HTMLDivElement>(null),
		cast = useSpark();
	const [feedback, setFeedback] = useState<{
		status: "Copied." | "Text selected.";
		id: number;
	}>();
	const syntax =
		language ??
		(/^\s*(npx|npm|pnpm|bun|yarn|curl)\s/.test(code) ? "bash" : "tsx");
	const highlighted = useMemo(() => {
		const grammar = Prism.languages[syntax];
		return grammar && syntax !== "text"
			? renderTokens(Prism.tokenize(code, grammar))
			: code;
	}, [code, syntax]);
	useSpellworkScroll(viewport, "both");
	useEffect(() => {
		if (!feedback) return;
		const reset = setTimeout(() => setFeedback(undefined), 1800);
		return () => clearTimeout(reset);
	}, [feedback]);
	async function copy() {
		try {
			await navigator.clipboard.writeText(code);
			const target = frame.current;
			if (target)
				cast.current?.(target, "edge", {
					tone: "seal",
					origin: { x: target.clientWidth - 19, y: 14 },
				});
			setFeedback((current) => ({
				status: "Copied.",
				id: (current?.id ?? 0) + 1,
			}));
		} catch {
			if (ref.current) {
				const range = document.createRange(),
					selection = window.getSelection();
				range.selectNodeContents(ref.current);
				selection?.removeAllRanges();
				selection?.addRange(range);
			}
			setFeedback((current) => ({
				status: "Text selected.",
				id: (current?.id ?? 0) + 1,
			}));
		}
	}
	return (
		<div className="spellwork-ui" style={{ width: "100%", minWidth: 0 }}>
			<div
				ref={frame}
				className="sw-surface sw-code"
				data-layout={layout}
				data-compact={compact}
			>
				<header>
					<div className="sw-code-label">
						<span>{label}</span>
						{syntax !== "text" && <small>{syntax}</small>}
					</div>
					<button
						type="button"
						className="sw-tab sw-code-icon"
						data-copied={feedback?.status === "Copied."}
						aria-label={"Copy " + label}
						title={"Copy " + label}
						onClick={copy}
					>
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.65"
							strokeLinecap="round"
							strokeLinejoin="round"
							width="17"
							height="17"
							aria-hidden="true"
						>
							{feedback?.status === "Copied." ? (
								<path d="m5 12 4 4L19 6" />
							) : (
								<>
									<rect x="8" y="8" width="12" height="12" rx="2" />
									<path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
								</>
							)}
						</svg>
					</button>
					{feedback?.status === "Copied." && (
						<span
							key={feedback.id}
							className="sw-code-charge"
							aria-hidden="true"
						/>
					)}
				</header>
				<pre
					className="sw-scrollbar sw-scroll-edges"
					data-sw-axis="both"
					ref={viewport}
					tabIndex={0}
					aria-label={label}
				>
					<code ref={ref}>{highlighted}</code>
				</pre>
				<output className="sw-only">{feedback?.status}</output>
			</div>
		</div>
	);
}
