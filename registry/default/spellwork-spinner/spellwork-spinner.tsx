import { useId } from "react";
import "../spellwork-core/generated/spellwork.css";

export function SpellworkSpinner({ label = "Loading" }: { label?: string }) {
  const id = useId();
  return (
    <span className="spellwork-ui">
      <span className="sw-spinner" role="status">
        <svg className="sw-spinner-mark" viewBox="0 0 20 24" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}brass`}>
              <stop stopColor="#7b5227" />
              <stop offset=".25" stopColor="#fff0c4" />
              <stop offset=".5" stopColor="#a87538" />
              <stop offset=".85" stopColor="#ffd08e" />
              <stop offset="1" stopColor="#75491f" />
            </linearGradient>
            <clipPath id={`${id}top`}>
              <path d="M4.6 3.6h10.8c0 4.6-2.6 6-4.7 8.4H9.3C7.2 9.6 4.6 8.2 4.6 3.6Z" />
            </clipPath>
            <clipPath id={`${id}bottom`}>
              <path d="M4.6 20.4h10.8c0-4.6-2.6-6-4.7-8.4H9.3c-2.1 2.4-4.7 3.8-4.7 8.4Z" />
            </clipPath>
          </defs>
          <path
            d="M4 3h12c0 5-2.9 6.4-4.9 9 2 2.6 4.9 4 4.9 9H4c0-5 2.9-6.4 4.9-9C6.9 9.4 4 8 4 3Z"
            fill="#1c3441"
            stroke="#a9cbd8"
            strokeWidth=".8"
          />
          <g fill="#ffc27d">
            <g clipPath={`url(#${id}top)`}>
              <path className="sw-sand-top" d="M3 4.5h14V13H3Z" />
            </g>
            <g clipPath={`url(#${id}bottom)`}>
              <path className="sw-sand-heap" d="M3 14.5 10 13l7 1.5V21H3Z" />
            </g>
            <path className="sw-sand-stream" d="M9.6 11h.8v9h-.8Z" />
          </g>
          <path
            d="M5.7 4.5c.2 2.6 1.3 3.9 2.5 5"
            fill="none"
            stroke="#f0fbff"
            strokeWidth=".9"
            strokeLinecap="round"
          />
          <path
            d="M2.5 1h15v2.2h-15ZM2.5 20.8h15V23h-15Z"
            fill={`url(#${id}brass)`}
          />
        </svg>
        {label}
      </span>
    </span>
  );
}
