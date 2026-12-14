"use client";
import * as Primitive from "@radix-ui/react-toast";
import type { ComponentProps } from "react";
import "../tokens/tokens.css";
import s from "./toast.module.css";

const join = (base: string, extra?: string) =>
  extra ? base + " " + extra : base;
export const ToastProvider = Primitive.Provider;
export const ToastClose = Primitive.Close;
export const ToastAction = Primitive.Action;
export function ToastViewport({
  className,
  ...props
}: ComponentProps<typeof Primitive.Viewport>) {
  return (
    <Primitive.Viewport {...props} className={join(s.viewport, className)} />
  );
}
export function Toast({
  className,
  ...props
}: ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root {...props} className={join(s.toast, className)} />;
}
export function ToastTitle({
  className,
  ...props
}: ComponentProps<typeof Primitive.Title>) {
  return <Primitive.Title {...props} className={join(s.title, className)} />;
}
export function ToastDescription({
  className,
  ...props
}: ComponentProps<typeof Primitive.Description>) {
  return (
    <Primitive.Description
      {...props}
      className={join(s.description, className)}
    />
  );
}
