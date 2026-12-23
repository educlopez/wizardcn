"use client";
import { useEffect, useRef } from "react";
import "./generated/spellwork.css";

export function usePicker(kind: "select" | "calendar", revision: string) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let mounted = true;
    let cleanup: (() => void) | undefined;
    import("./generated/charm-pickers.js").then(
      ({ mountSelect, mountCalendar }) => {
        if (mounted && ref.current)
          cleanup = (kind === "select" ? mountSelect : mountCalendar)(
            ref.current,
          );
      },
    );
    return () => {
      mounted = false;
      cleanup?.();
    };
  }, [kind, revision]);
  return ref;
}
