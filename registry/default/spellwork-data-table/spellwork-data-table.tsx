"use client";
import { useState, type ReactNode } from "react";
import { SpellworkTable } from "../spellwork-table/spellwork-table";
import { SpellworkPagination } from "../spellwork-pagination/spellwork-pagination";
import { SpellworkInput } from "../spellwork-input/spellwork-input";
import { useSpark } from "../spellwork-core/runtime";
export type SpellworkColumn<T> = {
	id: string;
	label: string;
	value: (row: T) => string | number;
	render?: (row: T) => ReactNode;
};

export function SpellworkDataTable<T>({
	caption,
	rows,
	columns,
	rowKey,
	pageSize = 5,
	toolbar,
	searchLabel = "Search",
}: {
	caption: string;
	rows: readonly T[];
	columns: readonly SpellworkColumn<T>[];
	rowKey: (row: T) => string;
	pageSize?: number;
	toolbar?: ReactNode;
	searchLabel?: string;
}) {
	const [query, setQuery] = useState(""),
		[page, setPage] = useState(1);
	const [sort, setSort] = useState<{ id: string; direction: 1 | -1 }>();
	const cast = useSpark();
	const size = Number.isFinite(pageSize)
		? Math.max(1, Math.trunc(pageSize))
		: 5;
	const list = rows.filter((row) =>
		columns.some((col) =>
			String(col.value(row))
				.toLocaleLowerCase()
				.includes(query.trim().toLocaleLowerCase()),
		),
	);
	const by = columns.find((c) => c.id === sort?.id);
	if (by && sort) {
		list.sort((a, b) => {
			const x = by.value(a),
				y = by.value(b);
			return (
				sort.direction *
				(typeof x === "number" && typeof y === "number"
					? x - y
					: String(x).localeCompare(String(y), undefined, { numeric: true }))
			);
		});
	}
	const pages = Math.max(1, Math.ceil(list.length / size)),
		current = Math.min(page, pages);
	return (
		<div className="spellwork-ui" style={{ width: "100%", minWidth: 0 }}>
			<div className="sw-data-controls" data-toolbar={!!toolbar}>
				<SpellworkInput
					label={searchLabel}
					type="search"
					value={query}
					onChange={(e) => {
						setQuery(e.currentTarget.value);
						setPage(1);
					}}
				/>
				{toolbar}
			</div>
			<SpellworkTable caption={caption}>
				<thead>
					<tr>
						{columns.map((col) => (
							<th
								key={col.id}
								scope="col"
								aria-sort={
									sort?.id === col.id
										? sort.direction === 1
											? "ascending"
											: "descending"
										: undefined
								}
							>
								<button
									type="button"
									onClick={(event) => {
										cast.current?.(event.currentTarget, "trace", {
											tone: "seal",
											reverse: sort?.id === col.id && sort.direction === 1,
										});
										setSort({
											id: col.id,
											direction:
												sort?.id === col.id && sort.direction === 1 ? -1 : 1,
										});
										setPage(1);
									}}
								>
									{col.label}
									<span
										key={sort?.id === col.id ? sort.direction : "idle"}
										className="sw-sort"
										aria-hidden="true"
									/>
								</button>
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{list.length ? (
						list.slice((current - 1) * size, current * size).map((row) => (
							<tr key={rowKey(row)}>
								{columns.map((col) => (
									<td key={col.id}>
										{col.render ? col.render(row) : col.value(row)}
									</td>
								))}
							</tr>
						))
					) : (
						<tr>
							<td colSpan={Math.max(1, columns.length)}>
								No matching records.
							</td>
						</tr>
					)}
				</tbody>
			</SpellworkTable>
			<div className="sw-data-pages">
				<SpellworkPagination
					page={current}
					pages={pages}
					onPageChange={setPage}
				/>
			</div>
		</div>
	);
}
