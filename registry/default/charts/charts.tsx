import "../tokens/tokens.css";
import s from "../workspace-styles/workspace.module.css";
export function Chart({
  title,
  data,
  kind = "bar",
}: {
  title: string;
  data: readonly { label: string; value: number }[];
  kind?: "bar" | "line";
}) {
  const max = Math.max(1, ...data.map((d) => d.value)),
    step = 300 / Math.max(1, data.length),
    y = (n: number) => 94 - (80 * Math.max(0, n)) / max;
  return (
    <figure className={s.chart}>
      <figcaption>{title}</figcaption>
      <svg aria-hidden="true" viewBox="0 0 300 100" preserveAspectRatio="none">
        <path
          d="M0 14h300M0 54h300M0 94h300"
          stroke="currentColor"
          opacity=".25"
          strokeDasharray="2 3"
        />
        {kind === "line" && (
          <polyline
            points={data
              .map((d, i) => [(i + 0.5) * step, y(d.value)].join(","))
              .join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        )}
        {data.map((d, i) =>
          kind === "bar" ? (
            <rect
              key={d.label}
              x={(i + 0.17) * step}
              y={y(d.value)}
              width={step * 0.66}
              height={94 - y(d.value)}
              fill="currentColor"
            />
          ) : (
            <circle
              key={d.label}
              cx={(i + 0.5) * step}
              cy={y(d.value)}
              r="3"
              fill="currentColor"
            />
          ),
        )}
      </svg>
      <ul className={s.key} aria-label="Resumen del gráfico">
        {data.map((d) => (
          <li key={d.label}>
            {d.label} <b>{d.value}</b>
          </li>
        ))}
      </ul>
      <details>
        <summary>Ver valores</summary>
        <ul>
          {data.map((d) => (
            <li key={d.label}>
              {d.label}: {d.value}
            </li>
          ))}
        </ul>
      </details>
    </figure>
  );
}
