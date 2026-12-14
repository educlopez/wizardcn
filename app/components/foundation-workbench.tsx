"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/registry/default/button/button";
import { Input } from "@/registry/default/input/input";
import {
  Field,
  Select,
  Textarea,
  Check,
  Switch,
  RadioGroup,
  Range,
  FileInput,
} from "@/registry/default/form-controls/form-controls";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "@/registry/default/drawer/drawer";
import {
  Badge,
  EmptyState,
  Progress,
  Skeleton,
  StatusNotice,
} from "@/registry/default/status/status";
import { Disclosure } from "@/registry/default/disclosure/disclosure";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/registry/default/dropdown-menu/dropdown-menu";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverClose,
} from "@/registry/default/popover/popover";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/registry/default/tooltip/tooltip";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/registry/default/alert-dialog/alert-dialog";
import {
  Toast,
  ToastProvider,
  ToastViewport,
  ToastTitle,
  ToastDescription,
  ToastClose,
} from "@/registry/default/toast/toast";
import s from "./foundation-workbench.module.css";

export function FormWorkbench() {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");
  const [quota, setQuota] = useState("40");
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("name") ?? "").trim();
    if (title.length < 3) {
      setError("Enter at least three characters.");
      event.currentTarget
        .querySelector("input[name=name]")
        ?.scrollIntoView({ block: "nearest" });
      (
        event.currentTarget.elements.namedItem("name") as HTMLInputElement
      ).focus({ preventScroll: true });
      return;
    }
    setSaved(
      `${title} · ${data.get("role")} · ${data.get("access")} access · ${data.get("quota")}% quota · digests ${data.has("digest") ? "on" : "off"}`,
    );
  }
  return (
    <form
      className={s.form}
      onSubmit={save}
      onReset={() => {
        setName("");
        setError("");
        setSaved("");
        setQuota("40");
      }}
    >
      <Field
        label="Workspace name"
        hint="At least three characters."
        error={error}
      >
        <Input
          name="name"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setError("");
          }}
          required
          maxLength={70}
        />
      </Field>
      <Field label="Contact email">
        <Input type="email" name="email" autoComplete="email" />
      </Field>
      <Field label="Default role">
        <Select name="role">
          <option>Viewer</option>
          <option>Editor</option>
        </Select>
      </Field>
      <Field label="Review date">
        <Input name="date" type="date" />
      </Field>
      <Field label="Notes">
        <Textarea name="notes" placeholder="Optional" />
      </Field>
      <Field label="Reference file" hint="Stays on this device.">
        <FileInput name="reference" />
      </Field>
      <RadioGroup
        label="Access"
        name="access"
        options={["Private", "Shared"]}
        defaultValue="Private"
      />
      <Field label={`Storage quota: ${quota}%`}>
        <Range
          name="quota"
          min="0"
          max="100"
          step="5"
          value={quota}
          onChange={(event) => setQuota(event.target.value)}
        />
      </Field>
      <div className={s.options}>
        <Check name="review">Require review</Check>
        <Switch name="digest" defaultChecked>
          Weekly digest
        </Switch>
      </div>
      <div className={s.actions}>
        <Button type="submit">Save preview</Button>
        <Button type="reset" variant="ghost">
          Reset
        </Button>
      </div>
      <div className={s.full}>
        <StatusNotice tone="success">
          {saved && `Saved in preview: ${saved}`}
        </StatusNotice>
      </div>
    </form>
  );
}

export function BasicWorkbenchDemo({
  kind,
  alternate = false,
}: {
  kind: string;
  alternate?: boolean;
}) {
  const [detail, setDetail] = useState(false);
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState(false);
  if (kind === "form-controls") return <FormWorkbench />;
  if (kind === "alert-dialog")
    return (
      <div className={s.stack}>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">Discard sample draft</Button>
          </AlertDialogTrigger>
          <AlertDialogContent theme={alternate ? "parchment" : "midnight"}>
            <AlertDialogTitle>Discard sample draft?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes the draft from this preview only.
            </AlertDialogDescription>
            <div className={s.confirm}>
              <AlertDialogCancel asChild>
                <Button variant="outline">Keep draft</Button>
              </AlertDialogCancel>
              <AlertDialogAction asChild>
                <Button
                  variant="destructive"
                  onClick={() => setMessage("Sample draft discarded.")}
                >
                  Discard draft
                </Button>
              </AlertDialogAction>
            </div>
          </AlertDialogContent>
        </AlertDialog>
        <StatusNotice>{message}</StatusNotice>
      </div>
    );
  if (kind === "toast")
    return (
      <ToastProvider duration={alternate ? 9000 : 6500}>
        <Button onClick={() => setToast(true)}>
          Preview saved notification
        </Button>
        <Toast open={toast} onOpenChange={setToast}>
          <ToastTitle>Workspace saved</ToastTitle>
          <ToastDescription>
            Demo notification. No data was sent.
          </ToastDescription>
          <ToastClose asChild>
            <Button size="sm" variant="outline">
              Dismiss
            </Button>
          </ToastClose>
        </Toast>
        <ToastViewport />
      </ToastProvider>
    );
  if (kind === "drawer")
    return (
      <Drawer>
        <DrawerTrigger asChild>
          <Button>Open settings</Button>
        </DrawerTrigger>
        <DrawerContent
          side={alternate ? "bottom" : "end"}
          size="lg"
          theme={alternate ? "parchment" : "midnight"}
        >
          <DrawerHeader>
            <DrawerTitle>Workspace settings</DrawerTitle>
            <DrawerDescription>
              Try the form. Nothing is sent to a server.
            </DrawerDescription>
          </DrawerHeader>
          <FormWorkbench />
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline">Close settings</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    );
  if (kind === "status")
    return (
      <div className={s.stack}>
        <div className={s.actions}>
          <Badge>Draft</Badge>
          <Badge tone="success">Ready</Badge>
          <Badge tone="warning">Review</Badge>
          <Badge tone="danger">Failed</Badge>
        </div>
        {alternate ? (
          <div aria-busy="true" aria-label="Loading workspace preview">
            <Skeleton />
          </div>
        ) : (
          <Progress label="Storage used" value={42} />
        )}
        <EmptyState title="No reports yet">
          New reports will appear here.
        </EmptyState>
        <Button variant="outline" onClick={() => setMessage("Preview saved.")}>
          Preview feedback
        </Button>
        <StatusNotice tone="success">{message}</StatusNotice>
      </div>
    );
  if (kind === "disclosure")
    return (
      <div className={s.stack}>
        <Disclosure
          label="Access"
          name={alternate ? "detail-variants" : "details"}
        >
          Private workspaces are visible to invited members.
        </Disclosure>
        <Disclosure
          label="Weekly digest"
          name={alternate ? "detail-variants" : "details"}
        >
          A summary of recent activity.
        </Disclosure>
      </div>
    );
  if (kind === "dropdown-menu")
    return (
      <div className={s.stack}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Display options</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            theme={alternate ? "parchment" : undefined}
            align="start"
          >
            <DropdownMenuLabel>Workspace view</DropdownMenuLabel>
            <DropdownMenuItem onSelect={() => setMessage("Compact")}>
              Compact
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setMessage("Comfortable")}>
              Comfortable
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled>Custom density</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <StatusNotice>{message && `Preview density: ${message}`}</StatusNotice>
      </div>
    );
  if (kind === "popover")
    return (
      <div className={s.stack}>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">View options</Button>
          </PopoverTrigger>
          <PopoverContent
            aria-label="View options"
            theme={alternate ? "parchment" : undefined}
          >
            <div className={s.stack}>
              <Switch
                checked={detail}
                onChange={(e) => setDetail(e.target.checked)}
              >
                Show details
              </Switch>
              <PopoverClose asChild>
                <Button variant="outline">Done</Button>
              </PopoverClose>
            </div>
          </PopoverContent>
        </Popover>
        {detail && <p>Workspace preview · Details visible</p>}
      </div>
    );
  return (
    <TooltipProvider delayDuration={alternate ? 0 : 250}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" aria-label="Workspace access information">
            <svg
              aria-hidden="true"
              width="17"
              height="17"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="10" cy="10" r="8" />
              <path d="M10 9v5m0-8h.01" />
            </svg>
          </Button>
        </TooltipTrigger>
        <TooltipContent side={alternate ? "bottom" : "top"}>
          Only invited members have access.
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
