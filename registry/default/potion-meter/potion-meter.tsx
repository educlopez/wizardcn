"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ComponentPropsWithRef, CSSProperties } from "react";
import "../tokens/tokens.css";
import type { PotionLiquid } from "./potion-liquid";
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

/** Pigment in linear light: the dark body, then the veins that catch the light. */
const PIGMENTS = {
  moonwater: { deep: [0.004, 0.065, 0.26], light: [0.1, 0.52, 1] },
  ember: { deep: [0.3, 0.045, 0.008], light: [1, 0.36, 0.045] },
  verdant: { deep: [0.01, 0.13, 0.05], light: [0.24, 0.85, 0.16] },
  amethyst: { deep: [0.1, 0.025, 0.25], light: [0.55, 0.22, 1] },
} as const;

// Without WebGL 2 the drawn flask below stays. Its surface travels between these two heights of the flask.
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
  const [real, setReal] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const liquid = useRef<PotionLiquid | null>(null);
  const fraction = current / limit;
  const latest = useRef(fraction);
  const previous = useRef(current);

  // The potion only moves when the value does, then it settles.
  useEffect(() => {
    if (previous.current === current) return;
    previous.current = current;
    setStirred(true);
    const timer = setTimeout(() => setStirred(false), 1500);
    return () => clearTimeout(timer);
  }, [current]);

  useEffect(() => {
    latest.current = fraction;
    liquid.current?.pour(fraction);
  }, [fraction]);

  useEffect(() => {
    let mounted = true;
    void import("./potion-liquid").then(({ mountPotion }) => {
      if (!mounted || !canvas.current) return;
      liquid.current = mountPotion(canvas.current, {
        ...PIGMENTS[tone],
        fraction: latest.current,
        onReady: () => setReal(true),
      });
    });
    return () => {
      mounted = false;
      liquid.current?.dispose();
      liquid.current = null;
    };
  }, [tone]);

  const surface = EMPTY - (EMPTY - FULL) * fraction;

  return (
    <div
      {...props}
      className={className ? `${styles.root} ${className}` : styles.root}
      data-tone={tone}
      data-real={real || undefined}
      data-stirred={stirred || undefined}
      data-empty={current === 0 || undefined}
      role="meter"
      aria-labelledby={`${id}-label`}
      aria-valuemin={0}
      aria-valuemax={limit}
      aria-valuenow={current}
      aria-valuetext={reading}
    >
      <span className={styles.vessel} aria-hidden="true">
      <canvas ref={canvas} className={styles.canvas} />
      <svg viewBox="-15 -12 150 195" className={styles.flask}>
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
        <path className={styles.wax} d="M42 3Q42 0 45 0H75Q78 0 78 3V19Q75 24 72 18Q68 13 64 18T56 17Q51 13 48 20Q44 26 42 20Z" />
      </svg>
      </span>
      <span className={styles.text}>
        <span id={`${id}-label`} className={styles.label}>
          {label}
        </span>
        <span className={styles.value}>{reading}</span>
      </span>
    </div>
  );
}
