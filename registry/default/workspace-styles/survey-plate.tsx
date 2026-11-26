export function SurveyPlate() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 128"
      fill="none"
      stroke="currentColor"
      strokeWidth=".85"
      style={{
        width: "min(28%,13rem)",
        flexShrink: 0,
        color: "var(--wz-metal)",
      }}
    >
      <g transform="translate(100 64)">
        <circle r="50" />
        <circle r="46" strokeDasharray="1 4" />
        <circle r="38" />
        <ellipse rx="49" ry="14" transform="rotate(-28)" />
        <ellipse ry="42" rx="17" transform="rotate(-28)" opacity=".6" />
        <path d="m-59 31 117-62m-70 8 13 22 22 12-23-9-12-25Zm5 77h19m-10-7v7" />
        <circle r="3.2" fill="currentColor" />
      </g>
      <path d="m13 35 10-9 13 5M163 93l10-8 16 9" opacity=".55" />
      {[
        [13, 35],
        [23, 26],
        [36, 31],
        [163, 93],
        [173, 85],
        [189, 94],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="1.6" fill="currentColor" />
      ))}
    </svg>
  );
}
