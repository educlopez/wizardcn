"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ComponentPropsWithoutRef, MouseEvent } from "react";
import { LetterArt, SealMark } from "./letter-art";
import { createLetterAudio } from "./letter-audio";
import type { LetterEngine } from "./letter-engine";
import styles from "./sealed-letter.module.css";

export type SealedLetterProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> & {
  children: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  openLabel?: string;
  sound?: boolean;
};

export function SealedLetter({
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  openLabel = "Open letter",
  sound = false,
  className,
  ...rootProps
}: SealedLetterProps) {
  const id = useId().replace(/:/g, "");
  const panelId = `${id}-letter`;
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const [gesture, setGesture] = useState<"pointer" | "keyboard" | null>(null);
  const visible = open ?? localOpen;
  const pending = useRef(false);
  const wasOpen = useRef(visible);
  const focusWithinPanel = useRef(false);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const engine = useRef<LetterEngine | null>(null);
  const press = useRef<readonly [number, number] | null>(null);
  const latest = useRef(visible);
  const [real, setReal] = useState(false);
  const audio = useRef<ReturnType<typeof createLetterAudio>>(null);

  useEffect(() => {
    return () => {
      audio.current?.dispose();
      audio.current = null;
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    void import("./letter-engine").then(({ mountLetter }) => {
      if (!mounted || !back.current || !front.current) return;
      engine.current = mountLetter(back.current, front.current, {
        open: latest.current,
        onReady: () => setReal(true),
      });
    });
    return () => {
      mounted = false;
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);

  useEffect(() => {
    latest.current = visible;
    if (visible && panel.current && back.current?.parentElement) {
      // A long message starts small enough to fit inside its envelope.
      const room = back.current.parentElement.offsetHeight * 0.82;
      const fit = Math.min(0.93, room / panel.current.offsetHeight);
      panel.current.style.setProperty("--fit", fit.toFixed(3));
    }
    if (visible) engine.current?.open(press.current);
    else engine.current?.close();
    press.current = null;
  }, [visible]);

  useEffect(() => {
    if (!sound || !visible) audio.current?.stop();
  }, [sound, visible]);

  useEffect(() => {
    if (visible && pending.current) {
      pending.current = false;
      panel.current?.focus({ preventScroll: true });
      if (sound) {
        const quick =
          gesture === "keyboard" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        void audio.current?.play(quick).catch(() => {});
      }
    } else if (!visible && wasOpen.current) {
      if (focusWithinPanel.current)
        trigger.current?.focus({ preventScroll: true });
      focusWithinPanel.current = false;
      setGesture(null);
    }
    wasOpen.current = visible;
  }, [gesture, sound, visible]);

  function openLetter(event: MouseEvent<HTMLButtonElement>) {
    pending.current = true;
    setGesture(event.detail === 0 ? "keyboard" : "pointer");
    if (event.detail !== 0) {
      // The wax cracks from the point that was pressed.
      const box = event.currentTarget.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width) * 2 - 1;
      const y = 1 - ((event.clientY - box.top) / box.height) * 2;
      const far = Math.max(1, Math.hypot(x, y) / 0.7);
      press.current = [x / far, y / far];
    }
    if (sound) {
      try {
        audio.current ??= createLetterAudio();
        audio.current?.unlock();
      } catch {
        // Audio is optional; the letter remains available.
      }
    }
    if (open === undefined) setLocalOpen(true);
    onOpenChange?.(true);
  }

  return (
    <div
      {...rootProps}
      className={className ? `${styles.root} ${className}` : styles.root}
      data-state={visible ? "open" : "sealed"}
      data-real={real || undefined}
      data-gesture={gesture ?? undefined}
    >
      <LetterArt id={id} back={back} front={front}>
        <button
          ref={trigger}
          type="button"
          className={styles.trigger}
          aria-label={openLabel}
          aria-controls={panelId}
          aria-expanded={visible}
          hidden={visible}
          onClick={openLetter}
        >
          <SealMark id={id} />
        </button>
      </LetterArt>
      <div
        ref={panel}
        id={panelId}
        className={styles.message}
        tabIndex={-1}
        hidden={!visible}
        onFocus={() => {
          focusWithinPanel.current = true;
        }}
        onBlur={(event) => {
          if (
            event.relatedTarget &&
            !event.currentTarget.contains(event.relatedTarget)
          ) {
            focusWithinPanel.current = false;
          }
        }}
      >
        {children}
      </div>
    </div>
  );
}
