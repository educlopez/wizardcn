"use client";

import * as Primitive from "@radix-ui/react-dialog";
import type { ComponentPropsWithRef } from "react";
import "../tokens/tokens.css";
import styles from "./dialog.module.css";

export const Dialog = Primitive.Root;
export const DialogTrigger = Primitive.Trigger;
export const DialogClose = Primitive.Close;

function join(base: string, className?: string) {
  return className ? `${base} ${className}` : base;
}

export type DialogContentProps = ComponentPropsWithRef<
  typeof Primitive.Content
> & {
  variant?: "panel" | "engraved";
  size?: "sm" | "md" | "lg";
  theme?: "midnight" | "parchment";
  container?: ComponentPropsWithRef<typeof Primitive.Portal>["container"];
  showClose?: boolean;
  closeLabel?: string;
  placement?: "center" | "start" | "end" | "bottom";
};

export function DialogContent({
  className,
  children,
  variant = "engraved",
  size = "md",
  theme,
  container,
  showClose = true,
  closeLabel = "Close dialog",
  placement = "center",
  ...props
}: DialogContentProps) {
  return (
    <Primitive.Portal container={container}>
      <Primitive.Overlay className={styles.overlay} />
      <Primitive.Content
        {...props}
        className={join(styles.content, className)}
        data-variant={variant}
        data-size={size}
        data-placement={placement}
        data-close={showClose || undefined}
        data-wizardcn-theme={theme}
      >
        {children}
        {showClose && (
          <Primitive.Close
            type="button"
            className={styles.close}
            aria-label={closeLabel}
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              focusable="false"
            >
              <path d="m5 5 10 10m0-10L5 15" />
            </svg>
          </Primitive.Close>
        )}
      </Primitive.Content>
    </Primitive.Portal>
  );
}

export function DialogHeader({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return <div {...props} className={join(styles.header, className)} />;
}
export function DialogTitle({
  className,
  ...props
}: ComponentPropsWithRef<typeof Primitive.Title>) {
  return (
    <Primitive.Title {...props} className={join(styles.title, className)} />
  );
}
export function DialogDescription({
  className,
  ...props
}: ComponentPropsWithRef<typeof Primitive.Description>) {
  return (
    <Primitive.Description
      {...props}
      className={join(styles.description, className)}
    />
  );
}
export function DialogFooter({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return <div {...props} className={join(styles.footer, className)} />;
}
