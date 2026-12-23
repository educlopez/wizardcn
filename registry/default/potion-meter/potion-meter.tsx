"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ComponentPropsWithRef, CSSProperties } from "react";
import "../tokens/tokens.css";
import styles from "./potion-meter.module.css";

export type PotionTone = "moonwater" | "ember" | "verdant" | "amethyst";

export type PotionMeterProps = Omit<
  ComponentPropsWithRef<"div">,
  "children"
> & {
  label: string;
  value: number;
  max?: number;
  tone?: PotionTone;
  /** Text for the current reading. Defaults to a percentage. */
  format?: (value: number, max: number) => string;
};

// The liquid surface travels between these two heights of the flask.
const EMPTY = 149;
const FULL = 47;
const FLASK =
  "M49 13V56C27 64 13 82 13 104C13 132 34 151 60 151S107 132 107 104C107 82 93 64 71 56V13Z";
const WAVE =
  "M-120 0Q-105 -7 -90 0T-60 0T-30 0T0 0T30 0T60 0T90 0T120 0T150 0T180 0T210 0T240 0V150H-120Z";

export function PotionMeter({
  label,
  value,
  max = 100,
  tone = "moonwater",
  format = (v, m) => `${Math.round((v / m) * 100)}%`,
  className,
  ...props
}: PotionMeterProps) {
  const id = useId();
  const limit = Number.isFinite(max) && max > 0 ? max : 100;
  const current = Math.min(
    limit,
    Math.max(0, Number.isFinite(value) ? value : 0),
  );
  const reading = format(current, limit);
  const [stirred, setStirred] = useState(false);
  const previous = useRef(current);

  // The potion only moves when the value does, then it settles.
  useEffect(() => {
    if (previous.current === current) return;
    previous.current = current;
    setStirred(true);
    const timer = setTimeout(() => setStirred(false), 1500);
    return () => clearTimeout(timer);
  }, [current]);

  const surface = EMPTY - (EMPTY - FULL) * (current / limit);

  return (
    <div
      {...props}
      className={className ? `${styles.root} ${className}` : styles.root}
      data-tone={tone}
      data-stirred={stirred || undefined}
      data-empty={current === 0 || undefined}
      role="meter"
      aria-labelledby={`${id}-label`}
      aria-valuemin={0}
      aria-valuemax={limit}
      aria-valuenow={current}
      aria-valuetext={reading}
    >
      <svg viewBox="0 0 120 164" className={styles.flask} aria-hidden="true">
        <defs>
          <clipPath id={`${id}-glass`}>
            <path d={FLASK} />
          </clipPath>
          <radialGradient id={`${id}-depth`} cx=".36" cy=".3" r=".85">
            <stop offset="0" stopColor="#fff" stopOpacity=".34" />
            <stop offset=".45" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#02060c" stopOpacity=".6" />
          </radialGradient>
        </defs>
        <ellipse className={styles.shadow} cx="60" cy="156" rx="35" ry="4" />
        <path className={styles.glass} d={FLASK} />
        <g clipPath={`url(#${id}-glass)`}>
          <g
            className={styles.level}
            style={{ "--surface": `${surface}px` } as CSSProperties}
          >
            <path className={styles.back} d={WAVE} />
            <path className={styles.front} d={WAVE} />
            <g className={styles.bubbles}>
              <circle cx="42" cy="44" r="2.6" />
              <circle cx="61" cy="58" r="1.7" />
              <circle cx="76" cy="40" r="3.1" />
              <circle cx="54" cy="28" r="1.5" />
              <circle cx="69" cy="66" r="2.1" />
            </g>
          </g>
          <circle cx="60" cy="104" r="48" fill={`url(#${id}-depth)`} />
        </g>
        <path className={styles.outline} d={FLASK} />
        <path
          className={styles.shine}
          d="M25 91Q29 76 42 69M22 104Q22 100 23 97M54 20V49"
        />
        <path className={styles.collar} d="M46 48Q60 53 74 48V54Q60 59 46 54Z" />
        <path className={styles.lip} d="M43 9H77V16H43Z" />
        <path className={styles.cork} d="M50 0H70L68 9H52Z" />
      </svg>
      <span className={styles.text}>
        <span id={`${id}-label`} className={styles.label}>
          {label}
        </span>
        <span className={styles.value}>{reading}</span>
      </span>
    </div>
  );
}
