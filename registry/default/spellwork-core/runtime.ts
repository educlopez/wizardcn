"use client";
import { useEffect, useRef } from "react";
import "./generated/spellwork.css";

export function useCharm() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let mounted = true;
    let cleanup: (() => void) | undefined;
    import("./generated/charm-button.js").then(({ mountCharm }) => {
      if (mounted && ref.current) cleanup = mountCharm(ref.current);
    });
    return () => {
      mounted = false;
      cleanup?.();
    };
  }, []);
  return ref;
}

export function useSpark() {
  const emit = useRef<typeof import("./generated/charm-light.js").spark | null>(
    null,
  );
  useEffect(() => {
    let mounted = true;
    import("./generated/charm-light.js").then(({ spark }) => {
      if (mounted) emit.current = spark;
    });
    return () => {
      mounted = false;
      emit.current = null;
    };
  }, []);
  return emit;
}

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
