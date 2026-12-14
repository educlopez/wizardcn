"use client";
import * as Primitive from "@radix-ui/react-tooltip";
import type { ComponentProps } from "react";
import "../tokens/tokens.css";
import s from "../floating-styles/floating.module.css";

export const TooltipProvider = Primitive.Provider;
export const Tooltip = Primitive.Root;
export const TooltipTrigger = Primitive.Trigger;
export function TooltipContent({
  className,
  theme,
  sideOffset = 7,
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
        className={[s.surface, s.tooltip, className].filter(Boolean).join(" ")}
      />
    </Primitive.Portal>
  );
}
