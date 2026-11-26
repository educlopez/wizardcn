"use client";

import * as Primitive from "@radix-ui/react-tabs";
import type { ComponentPropsWithRef } from "react";
import "../tokens/tokens.css";
import styles from "./tabs.module.css";

function join(base: string, className?: string) {
  return className ? `${base} ${className}` : base;
}

export function Tabs({
  className,
  ...props
}: ComponentPropsWithRef<typeof Primitive.Root>) {
  return <Primitive.Root {...props} className={join(styles.root, className)} />;
}

export type TabsListProps = ComponentPropsWithRef<typeof Primitive.List> & {
  variant?: "engraved" | "line";
};

export function TabsList({
  className,
  variant = "engraved",
  ...props
}: TabsListProps) {
  return (
    <Primitive.List
      {...props}
      className={join(styles.list, className)}
      data-variant={variant}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: ComponentPropsWithRef<typeof Primitive.Trigger>) {
  return (
    <Primitive.Trigger {...props} className={join(styles.trigger, className)} />
  );
}

export function TabsContent({
  className,
  ...props
}: ComponentPropsWithRef<typeof Primitive.Content>) {
  return (
    <Primitive.Content {...props} className={join(styles.content, className)} />
  );
}
