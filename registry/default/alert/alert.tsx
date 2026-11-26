import type { ComponentPropsWithRef, ReactNode } from "react";
import "../tokens/tokens.css";
import styles from "./alert.module.css";
import { OwlCourier } from "./owl-courier";
import { SealedLetter } from "@/components/sealed-letter/sealed-letter";

export type AlertVariant =
  "default" | "info" | "success" | "warning" | "destructive";

export type AlertProps = ComponentPropsWithRef<"div"> & {
  variant?: AlertVariant;
  announcement?: "polite" | "assertive";
  icon?: ReactNode | false;
  appearance?: "letter" | "panel";
  delivery?: "none" | "owl";
  deliverySize?: "compact" | "standard";
  onLetterOpen?: () => void;
  animateDelivery?: boolean;
  openLabel?: string;
  postmark?: string;
};

const marks: Record<AlertVariant, string> = {
  default: "M12 3l9 9-9 9-9-9 9-9Z",
  info: "M12 11v5m0-8h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  success: "m8 12 3 3 5-6M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  warning: "M12 9v4m0 3h.01M12 3 2.5 20h19L12 3Z",
  destructive: "M12 8v5m0 3h.01M8 3h8l5 5v8l-5 5H8l-5-5V8l5-5Z",
};

export function Alert({
  variant = "default",
  announcement,
  appearance = "letter",
  delivery = "none",
  deliverySize = "standard",
  onLetterOpen,
  animateDelivery = true,
  openLabel = "Break the seal to read the letter",
  postmark,
  icon,
  children,
  className,
  role,
  ...props
}: AlertProps) {
  if (appearance === "letter" && delivery === "owl") {
    return (
      <div
        {...props}
        role={
          role ??
          (announcement === "assertive"
            ? "alert"
            : announcement === "polite"
              ? "status"
              : undefined)
        }
        className={[styles.landing, className].filter(Boolean).join(" ")}
        data-appearance="letter"
        data-delivery-size={deliverySize}
        data-still={!animateDelivery || undefined}
        data-variant={variant}
      >
        <div className={styles.carrier}>
          <OwlCourier />
          <SealedLetter
            className={styles.mail}
            openLabel={openLabel}
            onOpenChange={(open) => {
              if (open) onLetterOpen?.();
            }}
          >
            {postmark && <p className={styles.postmark}>{postmark}</p>}
            {children}
          </SealedLetter>
        </div>
      </div>
    );
  }
  return (
    <div
      {...props}
      role={
        role ??
        (announcement === "assertive"
          ? "alert"
          : announcement === "polite"
            ? "status"
            : undefined)
      }
      className={className ? `${styles.root} ${className}` : styles.root}
      data-variant={variant}
      data-appearance={appearance}
    >
      {icon !== false && (
        <span className={styles.mark} aria-hidden="true">
          {icon ?? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              focusable="false"
            >
              <path d={marks[variant]} />
            </svg>
          )}
        </span>
      )}
      <div className={styles.content}>
        {appearance === "letter" && postmark && (
          <p className={styles.postmark}>{postmark}</p>
        )}
        {children}
      </div>
    </div>
  );
}

export function AlertTitle({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      {...props}
      className={className ? `${styles.title} ${className}` : styles.title}
    />
  );
}

export function AlertDescription({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      {...props}
      className={
        className ? `${styles.description} ${className}` : styles.description
      }
    />
  );
}
