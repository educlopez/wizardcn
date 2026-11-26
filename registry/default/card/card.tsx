import type { ComponentPropsWithRef } from "react";
import "../tokens/tokens.css";
import styles from "./card.module.css";

type DivProps = ComponentPropsWithRef<"div">;
type CardTitleProps = ComponentPropsWithRef<"h3"> & {
  as?: "h2" | "h3" | "h4" | "h5" | "h6";
};

export type CardProps = DivProps & {
  variant?: "default" | "outline" | "featured";
  density?: "compact" | "comfortable";
};

function join(base: string, className?: string) {
  return className ? `${base} ${className}` : base;
}

export function Card({
  variant = "default",
  density = "comfortable",
  className,
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={join(styles.card, className)}
      data-variant={variant}
      data-density={density}
    />
  );
}

export function CardHeader({ className, ...props }: DivProps) {
  return <div {...props} className={join(styles.header, className)} />;
}

export function CardTitle({
  as: Heading = "h3",
  className,
  ...props
}: CardTitleProps) {
  return <Heading {...props} className={join(styles.title, className)} />;
}

export function CardDescription({
  className,
  ...props
}: ComponentPropsWithRef<"p">) {
  return <p {...props} className={join(styles.description, className)} />;
}

export function CardContent({ className, ...props }: DivProps) {
  return <div {...props} className={join(styles.content, className)} />;
}

export function CardFooter({ className, ...props }: DivProps) {
  return <div {...props} className={join(styles.footer, className)} />;
}
