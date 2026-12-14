"use client";
import * as Tooltip from "@radix-ui/react-tooltip";
import type { ReactElement, ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";

export function SpellworkTooltip({
  children,
  content,
  delay = 300,
  container,
}: {
  children: ReactElement;
  content: ReactNode;
  delay?: number;
  container?: HTMLElement | null;
}) {
  return (
    <Tooltip.Provider delayDuration={delay}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
        <Tooltip.Portal container={container}>
          <div className="spellwork-ui">
            <Tooltip.Content
              sideOffset={7}
              className="sw-surface sw-float sw-tip"
            >
              {content}
            </Tooltip.Content>
          </div>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}
