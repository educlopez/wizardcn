"use client";
import type { ComponentProps } from "react";
import { DialogContent } from "../dialog/dialog";
export {
  Dialog as Drawer,
  DialogTrigger as DrawerTrigger,
  DialogClose as DrawerClose,
  DialogHeader as DrawerHeader,
  DialogTitle as DrawerTitle,
  DialogDescription as DrawerDescription,
  DialogFooter as DrawerFooter,
} from "../dialog/dialog";

type DrawerContentProps = Omit<
  ComponentProps<typeof DialogContent>,
  "placement"
> & {
  side?: "start" | "end" | "bottom";
};
export function DrawerContent({ side = "end", ...props }: DrawerContentProps) {
  return <DialogContent {...props} placement={side} />;
}
