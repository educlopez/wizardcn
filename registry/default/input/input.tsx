import type { ComponentPropsWithRef } from "react";
import "../tokens/tokens.css";
import styles from "./input.module.css";

export type InputProps = ComponentPropsWithRef<"input"> & {
  variant?: "outline" | "filled";
  density?: "compact" | "comfortable";
};

export function Input({
  variant = "outline",
  density = "comfortable",
  className,
  type = "text",
  ...props
}: InputProps) {
  return (
    <input
      {...props}
      type={type}
      data-variant={variant}
      data-density={density}
      className={className ? `${styles.input} ${className}` : styles.input}
    />
  );
}
