// Each group encloses one piece of furniture. Its full SVG bounds, including
// empty spaces between the pen strokes, are reserved outside the walking lane.
export function CloisterFurnishings({ places = {} }: { places?: Readonly<Record<string, readonly [number, number]>> }) {
  const at = (name: string, x: number, y: number) => {
    const [dx, dy] = places[name] ?? [0, 0];
    return `translate(${x + dx} ${y + dy})`;
  };
  return (
    <g
      stroke="#5c402b"
      strokeWidth=".95"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <g data-fixture="archive-stacks" transform={at("archive-stacks", 82, 82)}>
        <path d="M0 0h137l-2 3H2ZM2 4v19h133V4M5 21h127" fill="#9a744028" />
        {Array.from({ length: 25 }, (_, i) => {
          const x = 6 + i * 4.9,
            h = [13, 16, 11, 15, 14, 17, 12][i % 7];
          return (
            <g
              key={i}
              transform={`translate(${x} 20) skewX(${i % 6 === 2 ? -9 : 0})`}
            >
              <path
                d={`M0 0v-${h}l3.4-.4V0Zm.6-3h2m-2-${h - 7}h2`}
                fill={i % 3 === 1 ? "#805d3a5c" : "#e2bf88"}
              />
            </g>
          );
        })}
      </g>
      <g data-fixture="archive-scrolls" transform={at("archive-scrolls", 181, 141)}>
        <path d="m0 2 16-5 17 4-16 5Z" fill="#c4a172" />
        <path d="m0 2 1 3 16 5 17-6-1-3m-16 5v4" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i * 5 + 3} ${-i}) rotate(-12)`}>
            <path d="M0 0q-3-1-2-3l14-2q3 0 2 3L0 1Z" fill="#ecd3a2" />
            <ellipse cx="0" cy="-1" rx="2" ry="2.4" />
          </g>
        ))}
      </g>
      <g data-fixture="owl-roost" transform={at("owl-roost", 486, 82)}>
        <path d="M-8 26q25 1 52-3m-48 4v3m42-5v4M23 23l5-5" strokeWidth="1.5" />
        <path
          d="M1 22q-7-4-4-14l-1-6 6 3q4-3 8-1l5-4-1 7q5 9-2 16l-5 3Z"
          fill="#c4a378"
        />
        <path
          d="M-2 9q4-6 8 0 4-7 8-2-1 7-7 9-6-1-9-7ZM1 16q0 5 4 7m8-10q1 5-4 10M5 10l2 3 2-4"
          fill="#e5c798"
        />
        <circle cx="2" cy="9" r="1.3" fill="#442c1b" />
        <circle cx="10" cy="8" r="1.3" fill="#442c1b" />
        <path d="m1 25 2-2 1 3 2-2m4 1 2-3 1 3m-7-8 1 2 1-2m-4 3 1 2 1-1" />
        <path d="M24 22V9q6-9 13 0v12m-11-2v-8q4-6 8 0v8Z" fill="#86674760" />
      </g>
      <g data-fixture="glasshouse-bench" transform={at("glasshouse-bench", 586, 281)}>
        <path d="m0 32 51-2 7 3-54 3Zm4 4v5m49-7v4" fill="#bb9667" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${7 + i * 17} ${i === 1 ? -3 : 0})`}>
            <path
              d="m-3 26 10-.5-2 7h-6Zm-1-3 12-.6v3l-12 .6Z"
              fill="#bd8953"
            />
            <path
              d="M2 23Q5 11 0 2m2 16q-7-1-8-8 6 1 8 8Zm1-5q1-8 8-9-1 7-8 9ZM1 8q-6-2-6-8 5 2 6 8Z"
              fill="#9d895664"
            />
          </g>
        ))}
      </g>
      <g data-fixture="glasshouse-cloche" transform={at("glasshouse-cloche", 690, 358)}>
        <path d="M-9 13h20M-8 12Q-8-3 0-6q9 1 10 18ZM2 10V1m0 5-4-3m4 3 4-5m-11 8q0-8 3-11" />
        <circle cy="-8" r="1.7" />
      </g>
      <g data-fixture="winter-trellis" transform={at("winter-trellis", 151, 282)}>
        <path d="M0 30V7q8-14 17 0v23m-15-2V8q6-9 13 0v20m-13-8L14 8M2 9l12 12m-12 6 12-12" />
        <path d="M4 29q15-10 13-25m-3 14q-8 0-6-5 5-1 6 5Zm3-10q0-6 5-7 3 4-5 7Z" />
      </g>
      <g data-fixture="writing-desk" transform={at("writing-desk", 253, 91)}>
        <path
          d="m0 5 15-4 11 4-16 5ZM2 6v8m22-8v7m-15-3v6m1-11 4-5q1-8 7-8-1 7-7 9"
          fill="#bd9e714d"
        />
      </g>
      <g data-fixture="post" transform={at("post", 687, 84)}>
        <path
          d="m0 6 18-4 7 13-18 4Zm0 0 13 5 5-9m-10 21 20-4"
          fill="#e9cfa1"
        />
      </g>
      <g data-fixture="still" transform={at("still", 313, 305)}>
        <path d="M-6 0h5m-4 1v6q-12 14 2 13 12 0 0-13V1m-7 15q5-4 12-1m4-11q7 0 6 8l-1 5" />
        <ellipse cx="9" cy="19" rx="4" ry="2" />
      </g>
      <g data-fixture="well" transform={at("well", 527, 308)}>
        <ellipse rx="12" ry="6" />
        <ellipse rx="9" ry="3.7" />
        <path d="M-12 0v7q11 9 24 0V0M-7 4v4m7-2v5m7-7v4" />
      </g>
      <g data-fixture="index-drawers" transform={at("index-drawers", 362, 318)}>
        <path d="M0 0h20v13H0ZM0 6h20m-13-3h5m-5 6h5" />
      </g>
    </g>
  );
}
