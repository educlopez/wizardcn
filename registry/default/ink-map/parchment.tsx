"use client";

import { useEffect, useRef, useState } from "react";
import type { ParchmentSheet } from "./parchment-engine";
import styles from "./ink-map.module.css";

/** Folded until it is seen. The ink follows once the sheet lies flat. */
type State = "waiting" | "folded" | "inking" | "open" | "plain";

export function Parchment() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<State>("waiting");

  useEffect(() => {
    const element = canvas.current;
    const scene = element?.parentElement;
    if (!element || !scene) return;
    const flat = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mounted = true;
    let sheet: ParchmentSheet | null = null;
    let dry: ReturnType<typeof setTimeout> | undefined;
    const patience = setTimeout(() => {
      mounted = false;
      setState("plain");
    }, 1200);
    const open = () => sheet?.open();
    const sight = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        sight.disconnect();
        open();
      },
      { threshold: 0.2 },
    );
    void import("./parchment-engine")
      .then(({ mountParchment }) => {
        if (!mounted) return;
        sheet = mountParchment(element, {
          flat,
          onFlat: () => {
            setState("inking");
            dry = setTimeout(() => setState("open"), 1700);
          },
        });
        clearTimeout(patience);
        setState(!sheet ? "plain" : flat ? "open" : "folded");
        if (!sheet || flat) return;
        sight.observe(scene);
        scene.addEventListener("focusin", open, { once: true });
      })
      .catch(() => undefined);
    return () => {
      mounted = false;
      clearTimeout(patience);
      clearTimeout(dry);
      sight.disconnect();
      scene.removeEventListener("focusin", open);
      sheet?.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={styles.sheet}
      data-sheet={state}
    />
  );
}
