"use client";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ComponentProps,
} from "react";
import { useSpark } from "../spellwork-core/runtime";

function snap(value: number, min: number, max: number, step: number) {
  const steps = Math.max(0, Math.floor((max - min) / step + 1e-9));
  const index = Math.min(steps, Math.max(0, Math.round((value - min) / step)));
  return Number((min + index * step).toPrecision(14));
}

export function SpellworkSlider({
  label,
  name,
  min = 0,
  max = 100,
  step = 1,
  defaultValue,
  value,
  onChange,
  disabled = false,
  format = (n) => String(n),
}: {
  label: string;
  name?: string;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  value?: number;
  onChange?: ComponentProps<"input">["onChange"];
  disabled?: boolean;
  format?: (value: number) => string;
}) {
  const id = useId(),
    input = useRef<HTMLInputElement>(null),
    last = useRef(-1000);
  const safeStep = Number.isFinite(step) && step > 0 ? step : 1;
  const initial = snap(defaultValue ?? (min + max) / 2, min, max, safeStep);
  const [local, setLocal] = useState(initial);
  const current = snap(value ?? local, min, max, safeStep),
    fraction = Math.max(0, Math.min(1, (current - min) / (max - min || 1)));
  const fx = useSpark();
  useEffect(() => {
    const form = input.current?.form;
    const reset = () =>
      requestAnimationFrame(() => {
        if (input.current && value === undefined)
          setLocal(input.current.valueAsNumber);
      });
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, [value]);
  return (
    <div
      className="spellwork-ui"
      style={{ inlineSize: "100%", minInlineSize: 0 }}
    >
      <div className="field">
        <span>
          <label htmlFor={id}>{label}</label>{" "}
          <output htmlFor={id} aria-live="off">
            {format(current)}
          </output>
        </span>
        <span
          className="prism-control"
          style={
            {
              "--level": `${fraction * 100}%`,
              "--fraction": fraction,
            } as CSSProperties
          }
        >
          <input
            ref={input}
            id={id}
            name={name}
            type="range"
            aria-valuetext={format(current)}
            min={min}
            max={max}
            step={safeStep}
            disabled={disabled}
            value={value === undefined ? undefined : current}
            defaultValue={value === undefined ? initial : undefined}
            onChange={(e) => {
              const n = e.currentTarget.valueAsNumber;
              setLocal(n);
              const now = performance.now();
              if (now - last.current > 115) {
                last.current = now;
                fx.current?.(e.currentTarget.parentElement, "beam", {
                  tone: "prism",
                  fraction: Math.max(
                    0,
                    Math.min(1, (n - min) / (max - min || 1)),
                  ),
                });
              }
              onChange?.(e);
            }}
          />
          <span className="rail" aria-hidden="true" />
          <span className="crystal" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}
