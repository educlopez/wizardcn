"use client";
import * as Primitive from "@radix-ui/react-popover";
import type { ComponentProps } from "react";
import "../tokens/tokens.css";
import s from "../floating-styles/floating.module.css";

export const Popover = Primitive.Root;
export const PopoverTrigger = Primitive.Trigger;
export const PopoverClose = Primitive.Close;
export const PopoverAnchor = Primitive.Anchor;
export function PopoverContent({
  className,
  theme,
  sideOffset = 8,
  ...props
}: ComponentProps<typeof Primitive.Content> & {
  theme?: "midnight" | "parchment";
}) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        {...props}
        data-wizardcn-theme={theme}
        sideOffset={sideOffset}
        className={[s.surface, s.popover, className].filter(Boolean).join(" ")}
      />
    </Primitive.Portal>
  );
}
