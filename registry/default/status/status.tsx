import type { ComponentProps, ReactNode } from "react";
import "../tokens/tokens.css";
import s from "./status.module.css";

type Tone = "neutral" | "success" | "warning" | "danger";
const join = (base: string, extra?: string) =>
  extra ? base + " " + extra : base;

export function Badge({
  tone = "neutral",
  className,
  ...props
}: ComponentProps<"span"> & { tone?: Tone }) {
  return (
    <span {...props} data-tone={tone} className={join(s.badge, className)} />
  );
}

export function Progress({
  label,
  value,
  max = 100,
  className,
  ...props
}: Omit<ComponentProps<"progress">, "children" | "aria-label"> & {
  label: string;
}) {
  return (
    <div className={join(s.readout, className)}>
      <span>{label}</span>
      <progress {...props} aria-label={label} max={max} value={value} />
    </div>
  );
}

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={join(s.skeleton, className)}
      aria-hidden="true"
    />
  );
}

export function EmptyState({
  title,
  children,
  action,
}: {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className={s.empty}>
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
      >
        <path d="M8 16h24l4 14H4l4-14Zm0 0 3-7h18l3 7M14 24h12M16 5h8" />
        <path d="M11 33h18M20 2v3" />
      </svg>
      <strong>{title}</strong>
      {children && <div>{children}</div>}
      {action}
    </div>
  );
}

// Keep this present so assistive tech can observe message changes.
export function StatusNotice({
  children,
  tone = "neutral",
}: {
  children?: ReactNode;
  tone?: Tone;
}) {
  return (
    <div className={s.notice} role="status" data-tone={tone}>
      {children}
    </div>
  );
}
