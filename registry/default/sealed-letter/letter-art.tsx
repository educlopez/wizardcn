import type { ReactNode, Ref } from "react";
import styles from "./sealed-letter.module.css";

export function SealMark({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <use href={`#${id}-seal-art`} />
    </svg>
  );
}

export function LetterArt({
  id,
  back,
  front,
  children,
}: {
  id: string;
  back: Ref<HTMLCanvasElement>;
  front: Ref<HTMLCanvasElement>;
  children: ReactNode;
}) {
  // The drawn letter below stays when WebGL 2 is missing. Otherwise the two
  // canvases replace it, one on each side of the message.
  return (
    <>
    <div className={styles.art}>
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className={styles.definitions}
      >
        <defs>
          <linearGradient
            id={`${id}-body-paper`}
            x2=".92"
            y2="1"
            gradientUnits="objectBoundingBox"
          >
            <stop stopColor="#eddaa8" />
            <stop offset=".52" stopColor="#c6a276" />
            <stop offset="1" stopColor="#906340" />
          </linearGradient>
          <linearGradient
            id={`${id}-flap-paper`}
            x1=".15"
            y1="0"
            x2=".83"
            y2="1"
            gradientUnits="objectBoundingBox"
          >
            <stop stopColor="#f1dfb4" />
            <stop offset=".56" stopColor="#dec49a" />
            <stop offset="1" stopColor="#b18860" />
          </linearGradient>
          <linearGradient
            id={`${id}-pocket-paper`}
            x1=".05"
            y1=".82"
            x2=".82"
            y2="0"
            gradientUnits="objectBoundingBox"
          >
            <stop stopColor="#bea175" />
            <stop offset=".57" stopColor="#e6cb9e" />
            <stop offset="1" stopColor="#bb9369" />
          </linearGradient>
          <radialGradient id={`${id}-wax`} cx=".36" cy=".27" r=".74">
            <stop stopColor="#ac5147" />
            <stop offset=".58" stopColor="#7c2528" />
            <stop offset=".87" stopColor="#541418" />
            <stop offset="1" stopColor="#b05f4c" />
          </radialGradient>
          <radialGradient id={`${id}-stamp`} cx=".36" cy=".24" r=".78">
            <stop stopColor="#a44a42" />
            <stop offset="1" stopColor="#601e20" />
          </radialGradient>
          <filter id={`${id}-grain`} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".68"
              numOctaves="3"
              seed="14"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
          <path
            id={`${id}-flap-shape`}
            d="M3 9Q4 3 12 3L468 3Q477 4 477 10Q469 21 449 36L271 150Q241 173 211 150L29 36Q11 26 3 9Z"
          />
          <path
            id={`${id}-wax-outline`}
            d="M53 9Q60 9 64 12Q75 10 83 20Q91 27 92 43Q97 53 92 65Q93 78 80 85Q74 94 59 92Q50 98 37 93Q24 91 20 82Q9 77 11 64Q5 55 10 45Q8 34 16 26Q21 16 34 15Q43 8 53 9Z"
          />
          <g id={`${id}-seal-art`}>
            <use
              href={`#${id}-wax-outline`}
              fill={`url(#${id}-wax)`}
              stroke="#471817"
              strokeWidth="1.1"
            />
            <use
              href={`#${id}-wax-outline`}
              fill="#fff"
              filter={`url(#${id}-grain)`}
              opacity=".19"
              style={{ mixBlendMode: "multiply" }}
            />
            <path
              d="M14 52C12 43 17 35 21 30M28 23Q42 12 54 15M72 16Q83 19 87 31M85 75Q80 85 68 88"
              fill="none"
              stroke="#e19472"
              strokeLinecap="round"
              opacity=".56"
              strokeWidth="1.8"
            />
            <circle
              cx="51"
              cy="52"
              r="29"
              fill={`url(#${id}-stamp)`}
              stroke="#642022"
              strokeWidth="2.7"
            />
            <circle
              cx="51"
              cy="53"
              r="26"
              fill="none"
              stroke="#d58971"
              strokeWidth=".65"
              opacity=".68"
            />
            <path
              d="M33 41l8 22 10-17 9 17 8-22m-17-7v4M49 35h4"
              fill="none"
              stroke="#4d181b"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M33 40l8 22 10-17 9 17 8-22m-17-7v4M49 34h4"
              fill="none"
              stroke="#d4876f"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <clipPath id={`${id}-wax-left`}>
            <path d="M0 0H51L54 22 46 35 52 47 43 61 49 70 45 84 54 100H0Z" />
          </clipPath>
          <clipPath id={`${id}-wax-right`}>
            <path d="M52 0H100V100H54L45 84 49 70 43 61 52 47 46 35 54 22Z" />
          </clipPath>
        </defs>
      </svg>
      <svg
        className={styles.sheet + " " + styles.back}
        viewBox="0 0 480 291"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="3"
          width="476"
          height="285"
          rx="6"
          fill={`url(#${id}-body-paper)`}
          stroke="#725237"
          strokeWidth="2"
        />
        <rect
          className={styles.paperGrain}
          x="2"
          y="3"
          width="476"
          height="285"
          rx="5"
          fill="white"
          filter={`url(#${id}-grain)`}
        />
        <rect
          x="8"
          y="9"
          width="464"
          height="272"
          rx="3"
          fill="none"
          stroke="#60422b"
          opacity=".35"
        />
      </svg>
      <svg
        className={styles.sheet + " " + styles.front}
        viewBox="0 0 480 291"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M3 49Q3 42 11 45L220 176L259 176L469 45Q477 42 477 49V282Q477 287 471 287H9Q3 287 3 281Z"
          fill="#c0a077"
        />
        <path
          d="M3 282L202 131Q238 104 279 132L477 282Q474 287 469 287H10Q5 287 3 282Z"
          fill={`url(#${id}-pocket-paper)`}
          stroke="#7c5d41"
          strokeWidth=".9"
        />
        <path
          className={styles.paperGrain}
          d="M3 51Q3 42 11 45L220 176L259 176L469 45Q477 42 477 51V282Q477 287 471 287H9Q3 287 3 281Z"
          fill="white"
          filter={`url(#${id}-grain)`}
        />
        <path
          d="M11 279L204 137Q238 112 275 138L469 278"
          fill="none"
          stroke="#f4e0b8"
          strokeOpacity=".54"
        />
        <path d="M10 278h460" stroke="#96744d" opacity=".5" />
      </svg>
      <svg
        className={styles.sheet + " " + styles.flap}
        viewBox="0 0 480 167"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <use
          href={`#${id}-flap-shape`}
          fill={`url(#${id}-flap-paper)`}
          stroke="#6f4c30"
          strokeWidth="1.4"
        />
        <use
          className={styles.paperGrain}
          href={`#${id}-flap-shape`}
          fill="white"
          filter={`url(#${id}-grain)`}
        />
        <path
          d="M8 9H471M17 17Q28 26 46 39L217 145Q239 160 262 145L437 39Q455 27 463 18"
          fill="none"
          stroke="#f7e5bd"
          strokeWidth="1.3"
          opacity=".62"
        />
        <path
          d="M45 28h48m-48 5h29m309-5h48m-29 5h29"
          stroke="#937650"
          strokeWidth=".8"
          opacity=".58"
        />
      </svg>
      <div className={styles.waxBits} aria-hidden="true">
        <svg className={styles.biteA} viewBox="0 0 100 100">
          <use href={`#${id}-seal-art`} clipPath={`url(#${id}-wax-left)`} />
          <path
            d="m52 12 2 10-8 13 6 12-9 14 6 9-4 14 7 10"
            stroke="#eca88c"
            strokeWidth="1"
            fill="none"
          />
        </svg>
        <svg className={styles.biteB} viewBox="0 0 100 100">
          <use href={`#${id}-seal-art`} clipPath={`url(#${id}-wax-right)`} />
        </svg>
        <svg className={styles.chips} viewBox="0 0 100 100" fill="#a44f43">
          <path d="m44 38 5-3-1 6zm11 15 6 3-7 3zm-13 23 6 1-2 5zm22-49 4-2 1 4z" />
        </svg>
      </div>
      <canvas ref={back} className={styles.canvas} aria-hidden="true" />
    </div>
    <div className={`${styles.art} ${styles.cover}`}>
      <canvas ref={front} className={styles.canvas} aria-hidden="true" />
      {children}
    </div>
    </>
  );
}
