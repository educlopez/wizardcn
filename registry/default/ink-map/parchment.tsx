"use client";

import { useEffect, useRef, useState } from "react";
import type { ParchmentSheet } from "./parchment-engine";
import styles from "./ink-map.module.css";

/** Folded until it is seen. The ink follows once the sheet lies flat. */
type State = "waiting" | "folded" | "inking" | "soaking" | "open" | "plain";

/** Receives a setter for the opening, from 0 to 1, and returns its cleanup. */
export type ParchmentOpening = (set: (progress: number) => void) => () => void;

export function Parchment({ opening }: { opening?: ParchmentOpening }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const cover = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<State>("waiting");

  useEffect(() => {
    const element = canvas.current;
    const veil = cover.current;
    const scene = element?.parentElement;
    if (!element || !veil || !scene) return;
    const flat = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ended = new AbortController();
    let mounted = true;
    let sheet: ParchmentSheet | null = null;
    let dry: ReturnType<typeof setTimeout> | undefined;
    let release: (() => void) | undefined;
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
        sheet = mountParchment(element, veil, {
          flat,
          onFlat: () => {
            setState("inking");
            sheet?.soak();
            dry = setTimeout(() => setState("open"), 1700);
          },
        });
        clearTimeout(patience);
        setState(!sheet ? "plain" : flat ? "open" : "folded");
        if (!sheet || flat) return;
        if (opening) {
          const finish = () => {
            release?.();
            release = undefined;
            sheet?.hold(1);
            sheet?.soak(1);
            setState("open");
          };
          // The sheet lies flat first; the ink takes the last part of the way.
          release = opening((progress) => {
            sheet?.hold(Math.min(1, progress / 0.66));
            const ink = Math.min(1, Math.max(0, (progress - 0.6) / 0.4));
            sheet?.soak(ink);
            setState(ink <= 0 ? "folded" : ink < 1 ? "soaking" : "open");
          });
          scene.addEventListener("focusin", finish, { once: true, signal: ended.signal });
          return;
        }
        sight.observe(scene);
        scene.addEventListener("focusin", open, { once: true });
      })
      .catch(() => undefined);
    return () => {
      mounted = false;
      clearTimeout(patience);
      clearTimeout(dry);
      ended.abort();
      release?.();
      sight.disconnect();
      scene.removeEventListener("focusin", open);
      sheet?.dispose();
    };
  }, [opening]);

  return (
    <>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={styles.sheet}
        data-sheet={state}
      />
      <canvas ref={cover} aria-hidden="true" className={styles.veil} />
    </>
  );
}
