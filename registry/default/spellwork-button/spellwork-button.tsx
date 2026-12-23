"use client";
import {
  useEffect,
  useRef,
  type ComponentProps,
  type ComponentType,
} from "react";
import "./generated/charm-button.css";

type AnchorProps = ComponentProps<"a"> & { href: string };
type Action = (ComponentProps<"button"> & { href?: never; as?: never })
  | (AnchorProps & { as?: ComponentType<AnchorProps> });

export function SpellworkButton({
  children,
  quiet = false,
  sigil = !quiet,
  className,
  ...props
}: Action & { quiet?: boolean; sigil?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let mounted = true;
    let cleanup: (() => void) | undefined;
    void import("./generated/charm-button.js").then(({ mountCharm }) => {
      if (mounted && ref.current) cleanup = mountCharm(ref.current);
    });
    return () => {
      mounted = false;
      cleanup?.();
    };
  }, []);
  const classes = ["charm-button", className].filter(Boolean).join(" ");
  const face = (
    <span className="charm-face">
      {sigil && (
        <svg aria-hidden="true" className="charm-sigil" viewBox="0 0 24 24">
          <path d="M12 2q0 10 10 10-10 0-10 10 0-10-10-10Q12 12 12 2Z" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      )}
      {children}
    </span>
  );
  let action;
  if (props.href !== undefined) {
    const { as: Link = "a", ...linkProps } = props;
    action = <Link {...linkProps} className={classes}>{face}</Link>;
  } else {
    const { type = "button", ...buttonProps } = props;
    action = <button {...buttonProps} type={type} className={classes}>{face}</button>;
  }
  return (
    <span className="spellwork-ui">
      <span
        className="charm"
        ref={ref}
        data-intensity={quiet ? "quiet" : undefined}
      >
        {action}
      </span>
    </span>
  );
}
