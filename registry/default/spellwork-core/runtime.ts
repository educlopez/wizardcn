"use client";
import { useEffect, useRef } from "react";
import "./generated/spellwork.css";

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
