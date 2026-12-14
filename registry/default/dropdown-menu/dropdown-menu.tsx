"use client";
import * as Menu from "@radix-ui/react-dropdown-menu";
import type { ComponentProps } from "react";
import "../tokens/tokens.css";
import s from "../floating-styles/floating.module.css";

export const DropdownMenu = Menu.Root;
export const DropdownMenuTrigger = Menu.Trigger;
export const DropdownMenuGroup = Menu.Group;
type Theme = "midnight" | "parchment";
export function DropdownMenuContent({
  className,
  theme,
  sideOffset = 6,
  ...props
}: ComponentProps<typeof Menu.Content> & { theme?: Theme }) {
  return (
    <Menu.Portal>
      <Menu.Content
        {...props}
        data-wizardcn-theme={theme}
        sideOffset={sideOffset}
        className={[s.surface, s.menu, className].filter(Boolean).join(" ")}
      />
    </Menu.Portal>
  );
}
export function DropdownMenuItem({
  className,
  ...props
}: ComponentProps<typeof Menu.Item>) {
  return (
    <Menu.Item
      {...props}
      className={[s.item, className].filter(Boolean).join(" ")}
    />
  );
}
export function DropdownMenuLabel({
  className,
  ...props
}: ComponentProps<typeof Menu.Label>) {
  return (
    <Menu.Label
      {...props}
      className={[s.label, className].filter(Boolean).join(" ")}
    />
  );
}
export function DropdownMenuSeparator({
  className,
  ...props
}: ComponentProps<typeof Menu.Separator>) {
  return (
    <Menu.Separator
      {...props}
      className={[s.rule, className].filter(Boolean).join(" ")}
    />
  );
}
