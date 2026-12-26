"use client";

import type { ComponentPropsWithRef } from "react";
import "../tokens/tokens.css";
import styles from "./owl-post.module.css";
import { OwlCourier } from "./owl-courier";
import { SealedLetter } from "@/components/sealed-letter/sealed-letter";

export type OwlPostProps = ComponentPropsWithRef<"div"> & {
  /** Small line printed above the message. */
  postmark?: string;
  size?: "compact" | "standard" | "grand";
  /** Set to false to show the letter already delivered. */
  animateDelivery?: boolean;
  openLabel?: string;
  sound?: boolean;
  /** Called when the seal opens. In Next.js, pass this and other function props from a Client Component. */
  onLetterOpen?: () => void;
};

/** Mount once per delivery. Change `key` to send the owl again. */
export function OwlPost({
  postmark,
  size = "standard",
  animateDelivery = true,
  openLabel = "Break the seal to read the letter",
  sound = false,
  onLetterOpen,
  children,
  className,
  ...props
}: OwlPostProps) {
  return (
    <div
      {...props}
      className={className ? `${styles.landing} ${className}` : styles.landing}
      data-delivery-size={size}
      data-still={!animateDelivery || undefined}
    >
      <div className={styles.carrier}>
        <OwlCourier />
        <SealedLetter
          className={styles.mail}
          openLabel={openLabel}
          sound={sound}
          onOpenChange={(open) => {
            if (open) onLetterOpen?.();
          }}
        >
          {postmark && <p className={styles.postmark}>{postmark}</p>}
          {children}
        </SealedLetter>
      </div>
    </div>
  );
}
