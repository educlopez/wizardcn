"use client";
import { useState } from "react";
import { SpellworkChartSuite } from "../spellwork-chart-suite/spellwork-chart-suite";
import { SpellworkNativeSelect } from "../spellwork-native-select/spellwork-native-select";
import {
	SpellworkReportLedger,
	type LedgerReport,
} from "../spellwork-report-ledger/spellwork-report-ledger";
import { SpellworkSidebarBlock } from "../spellwork-sidebar-block/spellwork-sidebar-block";

type Period = {
	id: string;
	label: string;
	reports: readonly LedgerReport[];
	activity: readonly { label: string; value: number }[];
};
export function SpellworkDashboardBlock({
	periods,
}: {
	periods: readonly Period[];
}) {
	const [period, setPeriod] = useState(periods[0]?.id ?? "");
	const current = periods.find((p) => p.id === period) ?? periods[0];
	if (!current) return null;
	const filed = current.reports.filter(
		(report) => report.state === "Filed",
	).length;
	return (
		<SpellworkSidebarBlock
			title="Archive dashboard"
			sections={[
				{
					title: "Archive",
					links: [
						{ label: "Overview", href: "#archive-overview", current: true },
						{ label: "Activity", href: "#archive-activity" },
						{ label: "Reports", href: "#archive-reports" },
					],
				},
			]}
		>
			<div className="sw-dashboard-body" id="archive-overview">
				<header>
					<p className="sw-muted">Workspace / Overview</p>
					<SpellworkNativeSelect
						label="Date range"
						value={current.id}
						onChange={(event) => setPeriod(event.currentTarget.value)}
					>
						{periods.map((item) => (
							<option value={item.id} key={item.id}>
								{item.label}
							</option>
						))}
					</SpellworkNativeSelect>
				</header>
				<dl className="sw-dashboard-totals">
					<div>
						<dt>Reports</dt>
						<dd>{current.reports.length}</dd>
					</div>
					<div>
						<dt>Filed</dt>
						<dd>{filed}</dd>
					</div>
					<div>
						<dt>In review</dt>
						<dd>
							{
								current.reports.filter((report) => report.state === "In review")
									.length
							}
						</dd>
					</div>
				</dl>
				<div id="archive-activity">
					<SpellworkChartSuite
						family="bar"
						height={200}
						title={"Archive activity · " + current.label}
						data={current.activity}
						series={[{ key: "value", label: "Reports" }]}
					/>
				</div>
				<div id="archive-reports">
					<SpellworkReportLedger reports={current.reports} />
				</div>
			</div>
		</SpellworkSidebarBlock>
	);
}
