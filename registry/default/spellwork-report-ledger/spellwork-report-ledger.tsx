"use client";
import { useState } from "react";
import { SpellworkDataTable } from "../spellwork-data-table/spellwork-data-table";
import { SpellworkBadge } from "../spellwork-badge/spellwork-badge";
import { SpellworkNativeSelect } from "../spellwork-native-select/spellwork-native-select";
import { SpellworkAvatar } from "../spellwork-avatar/spellwork-avatar";
import "../spellwork-core/generated/spellwork.css";

export type LedgerReport = {
	id: string;
	title: string;
	assignee: string;
	avatar?: string;
	state: "Draft" | "In review" | "Filed";
	pages: number;
};

export function SpellworkReportLedger({
	reports,
}: {
	reports: readonly LedgerReport[];
}) {
	const [state, setState] = useState("all");
	const rows =
		state === "all"
			? reports
			: reports.filter((report) => report.state === state);
	return (
		<section className="spellwork-ui" aria-label="Archive inventory controls">
			<div className="sw-surface sw-assembly">
				<header className="sw-assembly-heading">
					<div>
						<p className="sw-muted">Operations / Archive</p>
						<h3 className="sw-title">Report ledger</h3>
					</div>
					<output className="sw-muted">
						{rows.length} of {reports.length} reports
					</output>
				</header>
				<SpellworkDataTable
					caption="Archive inventory"
					rows={rows}
					rowKey={(row) => row.id}
					pageSize={4}
					toolbar={
						<SpellworkNativeSelect
							label="Status filter"
							value={state}
							onChange={(event) => setState(event.target.value)}
						>
							<option value="all">All statuses</option>
							<option>Draft</option>
							<option>In review</option>
							<option>Filed</option>
						</SpellworkNativeSelect>
					}
					columns={[
						{ id: "title", label: "Report", value: (row) => row.title },
						{
							id: "owner",
							label: "Assignee",
							value: (row) => row.assignee,
							render: (row) => (
								<span className="sw-ledger-owner">
									<span aria-hidden="true">
										<SpellworkAvatar
											{...{ name: row.assignee, src: row.avatar }}
											size={26}
										/>
									</span>
									{row.assignee}
								</span>
							),
						},
						{
							id: "state",
							label: "Status",
							value: (row) => row.state,
							render: (row) => (
								<SpellworkBadge
									tone={
										row.state === "Filed"
											? "success"
											: row.state === "In review"
												? "warning"
												: undefined
									}
								>
									{row.state}
								</SpellworkBadge>
							),
						},
						{ id: "pages", label: "Pages", value: (row) => row.pages },
					]}
				/>
			</div>
		</section>
	);
}
