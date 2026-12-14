"use client";
import { useSpark } from "../spellwork-core/runtime";
export function SpellworkPagination({
	page,
	pages,
	onPageChange,
	label = "Pagination",
}: {
	page: number;
	pages: number;
	onPageChange: (page: number) => void;
	label?: string;
}) {
	const total = Number.isFinite(pages) ? Math.max(1, Math.trunc(pages)) : 1;
	const cast = useSpark();
	const current = Number.isFinite(page)
		? Math.min(total, Math.max(1, Math.trunc(page)))
		: 1;
	const visible = [...new Set([1, current - 1, current, current + 1, total])]
		.filter((n) => n > 0 && n <= total)
		.sort((a, b) => a - b);
	const turn = (target: HTMLButtonElement, next: number) => {
		if (next === current || next < 1 || next > total) return;
		cast.current?.(target, "trace", { tone: "wax", reverse: next < current });
		onPageChange(next);
	};
	return (
		<nav className="spellwork-ui" aria-label={label}>
			<ul className="sw-pages">
				<li>
					<button
						type="button"
						className="sw-page"
						disabled={current === 1}
						onClick={(event) => turn(event.currentTarget, current - 1)}
					>
						Previous
					</button>
				</li>
				{visible.map((n, i) => (
					<li key={n}>
						{i > 0 && n - visible[i - 1] > 1 && (
							<span aria-hidden="true">… </span>
						)}
						<button
							type="button"
							className="sw-page"
							aria-label={`Page ${n}`}
							aria-current={n === current ? "page" : undefined}
							onClick={(event) => turn(event.currentTarget, n)}
						>
							{n}
						</button>
					</li>
				))}
				<li>
					<button
						type="button"
						className="sw-page"
						disabled={current === total}
						onClick={(event) => turn(event.currentTarget, current + 1)}
					>
						Next
					</button>
				</li>
			</ul>
		</nav>
	);
}
