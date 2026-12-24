import { useId, type CSSProperties, type ReactNode } from "react";
import "../tokens/tokens.css";
import "./scribe.css";
import { Parchment, type ParchmentOpening } from "./parchment";
import styles from "./ink-map.module.css";

export type InkMapDestination = {
  id: string;
  title: string;
  href: string;
  description?: string;
  x: number;
  y: number;
  route?: string;
};

export type InkMapProps = {
  walkers?: readonly InkMapWalker[];
  destinations: readonly InkMapDestination[];
  artwork?: ReactNode;
  /** Sheet width and height in map coordinates. A tall sheet suits phones. Default: 800 by 500. */
  size?: readonly [width: number, height: number];
  currentId?: string;
  highlightedId?: string;
  defaultView?: "map" | "list";
  label?: string;
  labels?: Partial<{
    map: string;
    list: string;
    view: string;
    current: string;
    hint: string;
    pause: string;
  }>;
  /** Leaves out the title bar and the list view. */
  bare?: boolean;
  /** Unfolds the sheet from your own source, such as scroll, instead of once on sight. */
  opening?: ParchmentOpening;
  className?: string;
};

export type InkMapWalker = {
  name: string;
  /** Closed patrol, in map coordinates. */
  points: readonly (readonly [number, number])[];
  seconds?: number;
  phase?: number;
};

function Patrol({ walker }: { walker: InkMapWalker }) {
  const id = useId();
  const { points, name } = walker;
  if (points.length < 2) return null;
  const segments = points
    .map(([x, y], i) => {
      const [nx, ny] = points[(i + 1) % points.length];
      return {
        x,
        y,
        dx: nx - x,
        dy: ny - y,
        length: Math.hypot(nx - x, ny - y),
      };
    })
    .filter((s) => s.length > 0);
  const length = segments.reduce((v, s) => v + s.length, 0);
  if (!length) return null;
  const count = Math.min(120, 2 * Math.max(2, Math.round(length / 21)));
  const time = Math.max(4, walker.seconds ?? 24),
    phase = walker.phase ?? 0;
  const style = {
    "--period": time + "s",
    "--phase": round(-time * phase) + "s",
    offsetPath: `path("M${points.map((p) => p.join(" ")).join(" L")} Z")`,
  } as CSSProperties;
  let segment = 0,
    start = 0;
  const half = Math.max(43, name.length * 4.6);
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const distance = (i * length) / count;
        while (
          segment < segments.length - 1 &&
          distance > start + segments[segment].length
        )
          start += segments[segment++].length;
        const s = segments[segment],
          t = (distance - start) / s.length,
          side = i % 2 ? 1 : -1;
        const x = s.x + t * s.dx - (side * 2.5 * s.dy) / s.length,
          y = s.y + t * s.dy + (side * 2.5 * s.dx) / s.length;
        return (
          <g
            key={i}
            transform={`translate(${round(x)} ${round(y)}) rotate(${round((Math.atan2(s.dy, s.dx) * 180) / Math.PI)}) scale(1.18 ${side * 1.25})`}
            style={
              {
                "--period": time + "s",
                "--strike": round(time * (i / count - phase - 1)) + "s",
              } as CSSProperties
            }
          >
            <path
              className={styles.print}
              d="M-2-1.2l-1.9.1q-1.1 1.2 0 2.1l1.8-.1Z"
            />
            <path
              className={styles.print}
              data-sole=""
              d="M-.6-1.3Q1.2-2.7 3.6-1.7Q5.4-.7 4.5.7Q3.7 2 1.6 1.6L-.8.9Z"
            />
          </g>
        );
      })}
      <g className={styles.traveler} style={style}>
        <g transform="translate(0 -25) rotate(-4)">
          <defs>
            <linearGradient
              id={id + "paper"}
              x1="0"
              x2="1"
              gradientUnits="objectBoundingBox"
            >
              <stop stopColor="#af8051" />
              <stop offset=".08" stopColor="#efcf94" />
              <stop offset=".29" stopColor="#f6deb0" />
              <stop offset=".72" stopColor="#ecd09a" />
              <stop offset=".97" stopColor="#c29a69" />
              <stop offset="1" stopColor="#936c48" />
            </linearGradient>
            <path id={id + "line"} d={`M${-half} 8 Q-8 -1 ${half} 5`} />
          </defs>
          <path
            fill="#a98055"
            stroke="#65452d"
            strokeWidth=".8"
            d={`M${-half + 5} -9q-12 -2 -16 4q-1 3 3 7l-5 7q11-6 21-3Zm${2 * half - 10} -3q10-3 18-1l-4 6 5 5q-9-2-18 5Z`}
          />
          <path
            fill={`url(#${id}paper)`}
            className={styles.ribbon}
            d={`M${-half} -10Q-13 -20 ${half} -13q-4 11 0 23Q-8 5 ${-half + 1} 16q3-13-1-26Z`}
          />
          <path
            d={`M${-half + 3} 13Q-8 3 ${half - 2} 8`}
            fill="none"
            stroke="#795532"
            strokeOpacity=".34"
            strokeWidth=".65"
          />
          <text textAnchor="middle">
            <textPath href={"#" + id + "line"} startOffset="50%">
              {name}
            </textPath>
          </text>
        </g>
      </g>
    </g>
  );
}

function percent(value: number, max: number) {
  return `${(Math.min(max, Math.max(0, Number.isFinite(value) ? value : 0)) / max) * 100}%`;
}

/** Servers and browsers disagree on the last digits of trigonometry. */
const round = (n: number) => Math.round(n * 100) / 100;

export function InkMap({
  destinations,
  walkers = [],
  artwork,
  size: [width, height] = [800, 500],
  currentId,
  highlightedId,
  defaultView = "map",
  label = "Ink map",
  labels,
  bare = false,
  opening,
  className,
}: InkMapProps) {
  const id = useId();
  const text = {
    map: "Map",
    list: "List",
    view: "View",
    current: "Current",
    hint: "Scroll the map sideways or switch to List.",
    pause: "Pause footsteps",
    ...labels,
  };

  return (
    <nav
      aria-label={label}
      data-bare={bare || undefined}
      className={className ? `${styles.root} ${className}` : styles.root}
    >
      <header className={styles.header} hidden={bare}>
        <span className={styles.title}>{label}</span>
        <fieldset className={styles.views}>
          <legend className={styles.visuallyHidden}>{text.view}</legend>
          <input
            className={styles.mapChoice}
            id={`${id}-map`}
            name={id}
            type="radio"
            defaultChecked={defaultView === "map"}
          />
          <label htmlFor={`${id}-map`}>{text.map}</label>
          <input
            id={`${id}-list`}
            name={id}
            type="radio"
            defaultChecked={defaultView === "list"}
          />
          <label htmlFor={`${id}-list`}>{text.list}</label>
        </fieldset>
      </header>
      <div className={styles.map}>
        {walkers.length > 0 && (
          <label className={styles.pause} title={text.pause}>
            <input type="checkbox" aria-label={text.pause} />
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8.5 6v12M15.5 6v12" />
              <path d="M8.5 5.5v13l10-6.5Z" />
            </svg>
          </label>
        )}
        <p className={styles.hint}>{text.hint}</p>
        <div className={styles.viewport}>
          <div className={styles.scene} data-tall={height > width || undefined} style={{ aspectRatio: `${width} / ${height}` }}>
            <Parchment opening={opening} />
            <svg
              className={styles.artwork}
              viewBox={`0 0 ${width} ${height}`}
              aria-hidden="true"
            >
              <rect
                x="15"
                y="15"
                width={width - 30}
                height={height - 30}
                rx="1"
                fill="none"
                stroke="currentColor"
                opacity=".6"
              />
              <rect
                x="21"
                y="21"
                width={width - 42}
                height={height - 42}
                rx="1"
                fill="none"
                stroke="currentColor"
                opacity=".35"
              />
              <path
                d={`M26 45V26H45M${width - 45} 26h19v19M26 ${height - 45}v19h19M${width - 45} ${height - 26}h19v-19`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              {artwork}
              {walkers.map((w) => (
                <Patrol key={w.name} walker={w} />
              ))}
            </svg>
            <ul className={styles.stops}>
              {destinations.map(({ id, title, href, x, y, route }) => (
                <li
                  key={id}
                  className={styles.stop}
                  data-highlighted={highlightedId === id ? "" : undefined}
                >
                  <a
                    className={styles.pin}
                    href={href}
                    aria-current={currentId === id ? "page" : undefined}
                    style={{ left: percent(x, width), top: percent(y, height) }}
                  >
                    <span className={styles.mark} aria-hidden="true" />
                    <span className={styles.name}>{title}</span>
                  </a>
                  {route && (
                    <svg
                      viewBox={`0 0 ${width} ${height}`}
                      className={styles.route}
                      aria-hidden="true"
                    >
                      <path className={styles.guide} d={route} />
                      <path className={styles.bleed} d={route} pathLength="1" />
                      <path className={styles.trace} d={route} pathLength="1" />
                    </svg>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <ul className={styles.directory}>
        {destinations.map(({ id, title, href, description }) => (
          <li key={id}>
            <a href={href} aria-current={currentId === id ? "page" : undefined}>
              <span>{title}</span>
              {currentId === id && (
                <span className={styles.current} aria-hidden="true">
                  {text.current}
                </span>
              )}
              {description && <small>{description}</small>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
