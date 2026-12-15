"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/registry/default/alert/alert";
import type { AlertVariant } from "@/registry/default/alert/alert";
import { Button } from "@/registry/default/button/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/default/dialog/dialog";
import type { DialogContentProps } from "@/registry/default/dialog/dialog";
import { Input } from "@/registry/default/input/input";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/tabs/tabs";
import type { TabsListProps } from "@/registry/default/tabs/tabs";
import styles from "./library.module.css";

export function AlertDemo() {
  const [dispatch, setDispatch] = useState(0);
  const [plain, setPlain] = useState(false);
  const [dashboard, setDashboard] = useState(false);
  const arrived = dispatch > 0;
  return (
    <div className={styles.interactionDemo}>
      <label className={styles.previewChoice}>
        Preview context
        <select
          value={dashboard ? "dashboard" : "landing"}
          onChange={(e) => {
            setDashboard(e.target.value === "dashboard");
            setDispatch(0);
          }}
        >
          <option value="landing">Landing · featured delivery</option>
          <option value="dashboard">Dashboard · activity inbox</option>
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={plain}
          onChange={(event) => setPlain(event.target.checked)}
        />{" "}
        Read directly, without the delivery or seal
      </label>
      <Button variant="outline" onClick={() => setDispatch((n) => n + 1)}>
        {arrived
          ? plain
            ? "Request another report"
            : "Replay owl delivery"
          : "Request field report"}
      </Button>
      <div className={dashboard ? styles.inbox : undefined}>
        {dashboard && (
          <header className={styles.inboxHeader}>
            <span>Workspace / Activity</span>
            <strong>Report inbox</strong>
          </header>
        )}
        <div className={dashboard ? styles.inboxSlot : undefined}>
          <Alert
            key={dispatch}
            variant={arrived ? "success" : "info"}
            delivery={arrived && !plain ? "owl" : "none"}
            deliverySize={dashboard ? "compact" : "standard"}
            postmark={
              arrived
                ? `North tower · Dispatch ${String(dispatch).padStart(3, "0")}`
                : "North tower · Owl post"
            }
          >
            <AlertTitle>
              {arrived
                ? "Your field report has arrived"
                : "A letter from the archivist"}
            </AlertTitle>
            <AlertDescription>
              {arrived ? (
                <>
                  The latest observations are ready.{" "}
                  <a href="/#archive-preview">Read the field records</a>.
                </>
              ) : (
                "Request the field report and the tower will send it by owl post."
              )}
            </AlertDescription>
          </Alert>
        </div>
        {dashboard && (
          <footer className={styles.inboxFooter}>
            Field reports · Private to this workspace
          </footer>
        )}
      </div>
      <span className={styles.dispatchStatus} role="status">
        {arrived
          ? `Dispatch ${dispatch} received. ${plain ? "Your report is ready to read." : "Break the seal to read your field report."}`
          : ""}
      </span>
    </div>
  );
}

const notices: Array<[AlertVariant, string, string]> = [
  ["default", "Field note", "A quiet notice for everyday information."],
  ["info", "Archive moving", "Read access stays available during the move."],
  ["success", "Entry recorded", "The note is now part of the archive."],
  [
    "warning",
    "Link expiring",
    "This share link expires at the end of the day.",
  ],
  [
    "destructive",
    "Entry not saved",
    "Check your connection and retry the save.",
  ],
];

export function AlertVariants() {
  return (
    <div className={styles.specimens}>
      {notices.map(([variant, title, message]) => (
        <Alert key={variant} variant={variant}>
          <AlertTitle>{title}</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      ))}
      <Alert appearance="panel" icon={false}>
        <AlertTitle>Quiet panel</AlertTitle>
        <AlertDescription>
          Use a plain panel when nearby context already identifies the notice.
        </AlertDescription>
      </Alert>
    </div>
  );
}

export function DialogDemo() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("The Scriptorium");
  const [saved, setSaved] = useState(false);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = new FormData(event.currentTarget).get("archive-name");
    if (typeof next !== "string" || !next.trim()) return;
    setName(next.trim());
    setSaved(true);
    setOpen(false);
  }

  return (
    <div className={styles.intentDemo}>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button>Edit archive details</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit archive details</DialogTitle>
            <DialogDescription>
              Rename this workspace for the preview. Changes stay on this page.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={save}>
            <label className={styles.field}>
              Archive name
              <Input
                name="archive-name"
                defaultValue={name}
                required
                maxLength={72}
              />
            </label>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save details</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <p className={styles.exampleStatus} role="status">
        {saved
          ? `Preview saved: ${name}.`
          : "Try editing the name, then save or press Escape."}
      </p>
    </div>
  );
}

function DialogSpecimen({
  title,
  variant,
  size,
  theme,
}: { title: string } & Pick<DialogContentProps, "variant" | "size" | "theme">) {
  return (
    <div className={styles.specimen}>
      <p className="label">{title}</p>
      <Dialog>
        <DialogTrigger asChild>
          <Button
            size="sm"
            variant="outline"
          >{`Open ${title.toLowerCase()}`}</Button>
        </DialogTrigger>
        <DialogContent variant={variant} size={size} theme={theme}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>
              Same modal behavior, with a different surface and maximum width.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Done</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function DialogVariants() {
  return (
    <div className={styles.cardGrid}>
      <DialogSpecimen
        title="Compact panel"
        variant="panel"
        size="sm"
        theme="parchment"
      />
      <DialogSpecimen title="Standard engraving" variant="engraved" size="md" />
      <DialogSpecimen title="Wide engraving" variant="engraved" size="lg" />
    </div>
  );
}

function ArchiveTabs({
  label,
  variant,
  orientation,
  activationMode,
}: {
  label: string;
  variant?: TabsListProps["variant"];
  orientation?: "horizontal" | "vertical";
  activationMode?: "automatic" | "manual";
}) {
  return (
    <Tabs
      defaultValue="overview"
      orientation={orientation}
      activationMode={activationMode}
    >
      <TabsList aria-label={label} variant={variant}>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="history" disabled>
          History
        </TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p>Track the entries and correspondence in this workspace.</p>
      </TabsContent>
      <TabsContent value="history">
        <p>History is not available in this demo.</p>
      </TabsContent>
      <TabsContent value="members">
        <p>Review who can read or edit the archive.</p>
      </TabsContent>
    </Tabs>
  );
}

export function TabsDemo() {
  return (
    <div className={styles.interactionDemo}>
      <ArchiveTabs label="Archive sections" />
      <p className={styles.exampleStatus}>
        Use the arrow keys to switch sections. History is disabled.
      </p>
    </div>
  );
}

export function TabsVariants() {
  return (
    <div className={styles.specimens}>
      <div className={styles.specimen}>
        <p className="label">Engraved / horizontal</p>
        <ArchiveTabs label="Engraved horizontal tabs" variant="engraved" />
      </div>
      <div className={styles.specimen}>
        <p className="label">Line / vertical / manual activation</p>
        <ArchiveTabs
          label="Line vertical tabs"
          variant="line"
          orientation="vertical"
          activationMode="manual"
        />
        <p className={styles.exampleStatus}>
          Move focus with Up or Down. Press Enter or Space to select.
        </p>
      </div>
    </div>
  );
}
