"use client";
import * as Primitive from "@radix-ui/react-alert-dialog";
import type { ComponentProps } from "react";
import "../tokens/tokens.css";
import s from "../dialog/dialog.module.css";

export const AlertDialog = Primitive.Root;
export const AlertDialogTrigger = Primitive.Trigger;
export const AlertDialogCancel = Primitive.Cancel;
export const AlertDialogAction = Primitive.Action;
export function AlertDialogContent({
  className,
  theme,
  ...props
}: ComponentProps<typeof Primitive.Content> & {
  theme?: "midnight" | "parchment";
}) {
  return (
    <Primitive.Portal>
      <Primitive.Overlay className={s.overlay} />
      <Primitive.Content
        {...props}
        className={[s.content, className].filter(Boolean).join(" ")}
        data-variant="engraved"
        data-placement="center"
        data-wizardcn-theme={theme}
      />
    </Primitive.Portal>
  );
}
export function AlertDialogTitle({
  className,
  ...props
}: ComponentProps<typeof Primitive.Title>) {
  return (
    <Primitive.Title
      {...props}
      className={[s.title, className].filter(Boolean).join(" ")}
    />
  );
}
export function AlertDialogDescription({
  className,
  ...props
}: ComponentProps<typeof Primitive.Description>) {
  return (
    <Primitive.Description
      {...props}
      className={[s.description, className].filter(Boolean).join(" ")}
    />
  );
}
