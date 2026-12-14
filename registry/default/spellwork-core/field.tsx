"use client";
import { useId, useRef, type ReactNode } from "react";
import { useSpark } from "./runtime";

export function InkField({
  id: override,
  label,
  hint,
  error,
  edge = false,
  children,
}: {
  id?: string;
  label: string;
  hint?: string;
  error?: string;
  edge?: boolean;
  children: (props: {
    id: string;
    "aria-describedby": string | undefined;
    "aria-invalid": true | undefined;
  }) => ReactNode;
}) {
  const unique = useId(),
    id = override ?? unique;
  const last = useRef(-1000);
  const emit = useSpark();
  const described =
    [hint && id + "-hint", error && id + "-error"].filter(Boolean).join(" ") ||
    undefined;
  const field = (root: HTMLElement) => {
    const now = performance.now();
    if (now - last.current < 360) return;
    last.current = now;
    emit.current?.(root, "edge", { tone: "ink" });
  };
  return (
    <div className="spellwork-ui">
      <div className="field">
        <label htmlFor={id}>{label}</label>
        <div
          className={"ink-control" + (edge ? " native-edge" : "")}
          onFocus={(e) => field(e.currentTarget)}
          onPointerDown={(e) => field(e.currentTarget)}
          onInput={(e) => {
            if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
              e.currentTarget.classList.add("inking");
          }}
          onAnimationEnd={(e) => e.currentTarget.classList.remove("inking")}
          onBlur={(e) => e.currentTarget.classList.remove("inking")}
        >
          {children({
            id,
            "aria-describedby": described,
            "aria-invalid": error ? true : undefined,
          })}
          {!edge && (
            <svg aria-hidden="true" className="nib" viewBox="0 0 24 24">
              <path d="M4 20 6 13 16 3 21 8 11 18 4 20Zm2-7 5 5m-4-1 5-5m1-5 5 5" />
            </svg>
          )}
        </div>
        {hint && <small id={id + "-hint"}>{hint}</small>}
        {error && (
          <small id={id + "-error"} style={{ color: "#ffb9ab" }}>
            {error}
          </small>
        )}
      </div>
    </div>
  );
}

export type InkFieldProps = { label: string; hint?: string; error?: string };

export function describe(
  own: string | undefined,
  external: string | undefined,
) {
  return [own, external].filter(Boolean).join(" ") || undefined;
}
