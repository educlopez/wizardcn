"use client";
import * as Toast from "@radix-ui/react-toast";
import type { ReactNode } from "react";
import { SpellworkButton } from "../spellwork-button/spellwork-button";

export function SpellworkToastProvider({
  children,
  duration = 6500,
}: {
  children: ReactNode;
  duration?: number;
}) {
  return (
    <Toast.Provider duration={duration}>
      <div className="spellwork-ui">
        {children}
        <Toast.Viewport className="sw-toast-viewport" />
      </div>
    </Toast.Provider>
  );
}
export function SpellworkToast({
  title,
  description,
  open,
  onOpenChange,
  type = "foreground",
}: {
  title: string;
  description?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  type?: "foreground" | "background";
}) {
  return (
    <Toast.Root
      open={open}
      onOpenChange={onOpenChange}
      type={type}
      className="sw-surface sw-toast"
    >
      <Toast.Title className="sw-title">{title}</Toast.Title>
      {description && (
        <Toast.Description className="sw-muted">
          {description}
        </Toast.Description>
      )}
      <div>
        <Toast.Close asChild>
          <SpellworkButton quiet>Dismiss</SpellworkButton>
        </Toast.Close>
      </div>
    </Toast.Root>
  );
}
