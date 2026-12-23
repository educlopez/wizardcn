"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./owl-post.module.css";

// The drawn owl flies when WebGL 2 is missing.
function Wing() {
  return (
    <g stroke="#573e32" strokeWidth=".9" strokeLinejoin="round">
      <path
        fill="#ab8968"
        d="M74 45Q59 19 32 17Q17 13 3 3Q5 15 18 25L5 18Q8 29 25 36L13 32Q22 45 40 47L28 46Q43 57 66 54Z"
      />
      <path
        fill="#ddc6a1"
        d="M69 44Q53 26 33 23L12 12Q25 27 42 31L18 23Q31 36 48 39L27 34Q43 44 54 45L39 43Q51 52 67 51Z"
      />
      <path
        fill="none"
        d="M62 41q-6-8-12-9m6 9-10-5m7 9-12-4m-6-13-8-4m10 10-8-3"
      />
    </g>
  );
}
export function OwlCourier() {
  const flight = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [owl, setOwl] = useState<"waiting" | "drawn" | "real">("waiting");

  useEffect(() => {
    let mounted = true;
    let stop: (() => void) | null = null;
    // The journey holds until the owl is ready, but never for long.
    const patience = setTimeout(() => {
      mounted = false;
      setOwl("drawn");
    }, 1200);
    void import("./owl-engine")
      .then(({ mountOwl }) => {
        if (!mounted || !canvas.current || !flight.current) return;
        stop = mountOwl(canvas.current, flight.current);
        clearTimeout(patience);
        setOwl(stop ? "real" : "drawn");
      })
      .catch(() => undefined);
    return () => {
      mounted = false;
      clearTimeout(patience);
      stop?.();
    };
  }, []);

  return (
    <span
      ref={flight}
      aria-hidden="true"
      className={styles.flight}
      data-owl={owl}
    >
      <canvas ref={canvas} className={styles.owl} />
      <svg viewBox="0 0 152 98" fill="none" className={styles.bird}>
        <g className={styles.wing}>
          <Wing />
        </g>
        <g transform="translate(152 0) scale(-1 1)">
          <g className={styles.wing}>
            <Wing />
          </g>
        </g>
        <path
          d="m64 57-5 18 13-5 4 6 7-7 10 4-6-18"
          fill="#86674e"
          stroke="#4d362c"
        />
        <path
          d="M59 41q0-17 17-17 19 0 18 19-2 17-17 26Q62 62 59 41Z"
          fill="#c7a888"
          stroke="#573e32"
        />
        <path
          d="M60 37q2-16 16-8 13-8 17 6 0 11-17 20-14-9-16-18Z"
          fill="#f9ebce"
          stroke="#97775e"
        />
        <path d="m66 33 7 3m6 0 7-4" stroke="#98755a" />
        <g fill="#352b24">
          <ellipse cx="70" cy="38" rx="2.8" ry="3.3" />
          <ellipse cx="82" cy="38" rx="2.8" ry="3.3" />
          <path d="m73 40 6-1-3 7Z" />
        </g>
        <path
          d="m66 52 2 3 1-2m3 3 2 3 1-2m6-5 1 3 2-3m-9 7 2 3 2-3"
          stroke="#80674f"
        />
        <path
          d="M68 63q-2 3-1 6m3-6q-2 4-1 6m13-6q2 4 1 6m2-6q2 3 1 6"
          className={styles.talons}
          stroke="#624735"
          strokeWidth="1.6"
        />
      </svg>
    </span>
  );
}
