export function BrandMark() {
  return (
    <svg viewBox="0 0 32 36" fill="none" aria-hidden="true">
      <path
        d="M16 1.5 30 9.6v16.8L16 34.5 2 26.4V9.6L16 1.5Z"
        stroke="currentColor"
      />
      <path
        d="m7 14 4.5 10 4.5-8 4.5 8L25 14m-9-7v4m-2-2h4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Instrument() {
  return (
    <svg
      className="instrument"
      viewBox="0 0 480 480"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="240"
        cy="240"
        r="215"
        stroke="currentColor"
        strokeWidth=".65"
      />
      <circle
        cx="240"
        cy="240"
        r="204"
        stroke="currentColor"
        strokeDasharray="1 6"
      />
      <circle
        cx="240"
        cy="240"
        r="178"
        stroke="currentColor"
        strokeWidth=".6"
      />
      <path
        d="M240 14v43m0 366v43M14 240h43m366 0h43M85 85l33 33m244 244 33 33M85 395l33-33m244-244 33-33M240 46l194 194-194 194L46 240Z"
        stroke="currentColor"
        strokeWidth=".7"
      />
      <path
        d="M240 61l7 13-7 13-7-13Zm0 333 7 13-7 13-7-13ZM61 240l13-7 13 7-13 7Zm333 0 13-7 13 7-13 7Z"
        stroke="currentColor"
      />
    </svg>
  );
}

export function ObservatoryMark() {
  return (
    <svg
      className="foundation-engraving"
      viewBox="0 0 550 260"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor">
        <circle cx="370" cy="130" r="101" opacity=".65" />
        <circle cx="370" cy="130" r="95" opacity=".3" />
        <circle cx="370" cy="130" r="83" strokeDasharray="1 5" opacity=".7" />
        <path
          d="M370 19v222M255 130h230M294 54l152 152M294 206 446 54"
          opacity=".38"
        />
        <path d="m370 45 85 85-85 85-85-85 85-85Z" opacity=".7" />
        <path
          d="M350 165h40l-9-21v-22l-11-23-11 23v22l-9 21Zm-11 0h62m-64 8h66m-33-31v-12"
          opacity=".8"
        />
        <path d="m370 31 4 7-4 7-4-7 4-7Zm0 184 4 7-4 7-4-7 4-7Zm-99-85 7-4 7 4-7 4-7-4Zm184 0 7-4 7 4-7 4-7-4Z" />
        <path
          d="M34 178c63 0 71-35 131-35s78 27 125 27m-196 20c48-1 66-23 105-23m256 4c35-14 59-9 82 19"
          opacity=".32"
        />
      </g>
    </svg>
  );
}

export function ArchiveScene() {
  return (
    <svg
      className="archive-scene"
      viewBox="0 0 520 425"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="archive-mist" cx=".53" cy=".37" r=".64">
          <stop stopColor="#9bc1c7" stopOpacity=".32" />
          <stop offset=".56" stopColor="#537180" stopOpacity=".20" />
          <stop offset="1" stopColor="#111c27" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="archive-metal"
          x1="124"
          y1="33"
          x2="365"
          y2="413"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#725635" />
          <stop offset=".45" stopColor="#e2ca92" />
          <stop offset=".72" stopColor="#8c7146" />
          <stop offset="1" stopColor="#b99b64" />
        </linearGradient>
        <pattern
          id="archive-stars"
          width="52"
          height="61"
          patternUnits="userSpaceOnUse"
        >
          <path
            fill="#d8d0a9"
            d="M19 7h1v1h-1zM48 32h1v1h-1zM7 50h1v1H7z"
            opacity=".62"
          />
        </pattern>
        <clipPath id="archive-opening">
          <path d="M108 367V167C108 95 172 52 260 23c88 29 152 72 152 144v200H108Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#archive-opening)">
        <path fill="#141e29" d="M108 23h304v344H108z" />
        <path fill="url(#archive-mist)" d="M108 23h304v344H108z" />
        <path fill="url(#archive-stars)" d="M108 23h304v244H108z" />
        <circle
          cx="260"
          cy="151"
          r="55"
          fill="#bed7d4"
          fillOpacity=".08"
          stroke="#c2d3c7"
          strokeOpacity=".32"
        />
        <circle
          cx="260"
          cy="151"
          r="72"
          stroke="#c7b37f"
          strokeDasharray="1 5"
          strokeOpacity=".44"
        />
        <path
          d="M77 327 140 276l40 11 42-48 40 47 48-36 28 5 34-23 55 35 36 59v61H77z"
          fill="#233744"
        />
        <path
          d="m83 349 65-35 30 15 61-34 50 22 26-21 27 9 47-25 41 28 39 21v56H83z"
          fill="#1a2933"
        />
        <path
          d="M81 360c67-24 112-10 152-22s87-1 115-8 69-10 111 20v35H81z"
          fill="#101a24"
        />
        <path
          d="M216 335h85v-8h-15v-67h-8v-15h-10v-35l-8-16-8 16v35h-11v15h-7v67h-18z"
          fill="#0c151d"
          stroke="#52616a"
        />
        <path
          d="M256 274h8v19h-8zM256 228h8v14h-8z"
          fill="#a7d7ed"
          opacity=".76"
        />
        <path
          d="M120 307c53 11 98 11 159 0s105-13 152-1m-318 21c66 10 122 4 143-3s83-15 145-4"
          stroke="#c9d8d5"
          strokeOpacity=".14"
        />
      </g>
      <g stroke="url(#archive-metal)">
        <path
          d="M93 379V167C93 87 164 42 260 10c96 32 167 77 167 157v212"
          strokeWidth="1.1"
        />
        <path
          d="M100 375V167C100 91 168 46 260 16c92 30 160 75 160 151v208"
          opacity=".48"
        />
        <path d="M108 367V167C108 95 172 52 260 23c88 29 152 72 152 144v200H108Z" />
        <path d="M65 367h390m-406 12h422m-77 7H126" opacity=".72" />
        <path
          d="M87 162H70v13h12v-6H59m374-7h17v13h-12v-6h23M92 350H76v15h12m340-15h16v15h-12"
          opacity=".78"
        />
        <path
          d="m260 374 6 5-6 5-6-5zM72 367l-7 4-7-4 7-4zM455 367l7 4 7-4-7-4z"
          fill="#9f8150"
        />
        <path d="M232 151h56m-28-28v56m0-35 7 7-7 7-7-7z" opacity=".64" />
      </g>
    </svg>
  );
}
