"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Button, ButtonLink } from "@/registry/default/button/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/card/card";
import { Input } from "@/registry/default/input/input";
import { SealedLetter } from "@/registry/default/sealed-letter/sealed-letter";
import { LetterDemo } from "../letter-demo";
import type { LibrarySlug } from "../library-data";
import {
  AlertDemo,
  AlertVariants,
  DialogDemo,
  DialogVariants,
  TabsDemo,
  TabsVariants,
} from "./interaction-demos";
import { WorkspaceDemo } from "./workspace-demos";
import { InkMapDemo } from "./ink-map-demo";
import { BasicWorkbenchDemo } from "./foundation-workbench";
import styles from "./library.module.css";

function ButtonDemo() {
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current !== null) clearTimeout(timer.current);
    },
    [],
  );

  function save() {
    if (timer.current !== null) return;
    setStatus("saving");
    timer.current = setTimeout(() => {
      timer.current = null;
      setStatus("saved");
    }, 600);
  }

  return (
    <div className={styles.intentDemo}>
      <div className={styles.actionRow}>
        <Button onClick={save} loading={status === "saving"}>
          {status === "saving" ? "Saving entry…" : "Save entry"}
        </Button>
        <ButtonLink href="#installation" variant="outline">
          Installation
        </ButtonLink>
      </div>
      <p className={styles.exampleStatus} role="status">
        {status === "saved"
          ? "Entry saved for this preview."
          : status === "saving"
            ? "Saving."
            : "Try the primary action to see its loading state."}
      </p>
    </div>
  );
}

function InputDemo() {
  const field = useRef<HTMLInputElement>(null);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = field.current;
    if (!input) return;
    const valid = input.validity.valid;
    setError(!valid);
    setSuccess(valid);
    if (!valid) input.focus();
  }
  return (
    <form className={styles.inputDemo} noValidate onSubmit={submit}>
      <div className={styles.field}>
        <label htmlFor="preview-work-email">Work email</label>
        <Input
          ref={field}
          id="preview-work-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="name@company.com"
          aria-invalid={error || undefined}
          aria-describedby="preview-email-note"
          onChange={(event) => {
            if (event.currentTarget.validity.valid) setError(false);
            setSuccess(false);
          }}
        />
        <p id="preview-email-note" data-error={error || undefined}>
          {error
            ? "Enter a valid email address."
            : "A native email field with a custom visual state."}
        </p>
      </div>
      <Button type="submit">Validate address</Button>
      <p className={styles.exampleStatus} role="status">
        {success ? "The address is valid. No email was sent." : ""}
      </p>
    </form>
  );
}

function CardDemo() {
  const [saved, setSaved] = useState(false);
  return (
    <Card variant="featured" className={styles.cardDemo}>
      <CardHeader>
        <p className="label">Archive / Workspace</p>
        <CardTitle as="h3">The Scriptorium</CardTitle>
        <CardDescription>
          A shared room for drafts, notes and correspondence.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          Start with the title and description, then compose your own message
          and actions.
        </p>
      </CardContent>
      <CardFooter>
        <Button aria-pressed={saved} onClick={() => setSaved(!saved)}>
          {saved ? "Saved to archive" : "Save to archive"}
        </Button>
      </CardFooter>
    </Card>
  );
}

export function ComponentDemo({ slug }: { slug: LibrarySlug }) {
  switch (slug) {
    case "form-controls":
    case "alert-dialog":
    case "toast":
    case "drawer":
    case "status":
    case "disclosure":
    case "dropdown-menu":
    case "popover":
    case "tooltip":
      return <BasicWorkbenchDemo kind={slug} />;
    case "button":
      return <ButtonDemo />;
    case "input":
      return <InputDemo />;
    case "card":
      return <CardDemo />;
    case "alert":
      return <AlertDemo />;
    case "dialog":
      return <DialogDemo />;
    case "tabs":
      return <TabsDemo />;
    case "sealed-letter":
      return <LetterDemo />;
    case "ink-map":
      return <InkMapDemo />;
    default:
      return <WorkspaceDemo slug={slug} />;
  }
}

function Specimen({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.specimen}>
      <p className="label">{title}</p>
      <div>{children}</div>
    </div>
  );
}

function ButtonVariants() {
  const variants = [
    "primary",
    "secondary",
    "outline",
    "ghost",
    "destructive",
  ] as const;
  const [status, setStatus] = useState("");
  const action = (label: string) => () =>
    setStatus(`Previewed ${label}. No action was taken.`);

  return (
    <>
      <div className={styles.specimens}>
        <Specimen title="Variants">
          <div className={styles.actionRow}>
            {variants.map((variant) => (
              <Button key={variant} variant={variant} onClick={action(variant)}>
                {variant}
              </Button>
            ))}
          </div>
        </Specimen>
        <Specimen title="Sizes">
          <div className={styles.actionRow}>
            {(["sm", "md", "lg"] as const).map((size) => (
              <Button key={size} size={size} onClick={action(size)}>
                {size}
              </Button>
            ))}
          </div>
        </Specimen>
        <Specimen title="States">
          <div className={styles.actionRow}>
            <Button disabled>Disabled</Button>
            <Button loading>Loading</Button>
          </div>
        </Specimen>
      </div>
      <p className={styles.exampleStatus} role="status">
        {status}
      </p>
    </>
  );
}

function InputVariants() {
  return (
    <div className={styles.specimens}>
      <Specimen title="Appearance">
        <div className={styles.fields}>
          <label className={styles.field}>
            Outline
            <Input variant="outline" placeholder="Outline field" />
          </label>
          <label className={styles.field}>
            Filled
            <Input variant="filled" placeholder="Filled field" />
          </label>
        </div>
      </Specimen>
      <Specimen title="Density">
        <div className={styles.fields}>
          <label className={styles.field}>
            Compact
            <Input density="compact" placeholder="Compact field" />
          </label>
          <label className={styles.field}>
            Comfortable
            <Input density="comfortable" placeholder="Comfortable field" />
          </label>
        </div>
      </Specimen>
      <Specimen title="States">
        <div className={styles.fields}>
          <label className={styles.field}>
            Invalid
            <Input
              defaultValue="missing-domain"
              aria-invalid
              aria-describedby="input-variant-error"
            />
          </label>
          <label className={styles.field}>
            Read-only
            <Input readOnly value="The Scriptorium" />
          </label>
          <label className={styles.field}>
            Disabled
            <Input disabled value="Managed access" />
          </label>
        </div>
        <p className={styles.errorNote} id="input-variant-error">
          An error message should explain what to fix.
        </p>
      </Specimen>
    </div>
  );
}

function CardVariants() {
  const variants = ["default", "outline", "featured"] as const;
  return (
    <div className={styles.specimens}>
      <Specimen title="Variants">
        <div className={styles.cardGrid}>
          {variants.map((variant) => (
            <Card key={variant} variant={variant} density="compact">
              <CardTitle as="h3">{variant}</CardTitle>
              <CardDescription>Archive panel</CardDescription>
            </Card>
          ))}
        </div>
      </Specimen>
      <Specimen title="Density">
        <div className={styles.cardGrid}>
          {(["compact", "comfortable"] as const).map((density) => (
            <Card key={density} density={density}>
              <CardTitle as="h3">{density}</CardTitle>
              <CardDescription>Same panel, different spacing.</CardDescription>
            </Card>
          ))}
        </div>
      </Specimen>
    </div>
  );
}

function LetterVariants() {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.cardGrid}>
      <Specimen title="Initially open">
        <div className={styles.letterVariant}>
          <SealedLetter defaultOpen>
            <p>Visible on first render.</p>
          </SealedLetter>
        </div>
      </Specimen>
      <Specimen title="Controlled state">
        <div className={styles.letterVariant}>
          <SealedLetter
            open={open}
            onOpenChange={setOpen}
            openLabel="Open controlled letter"
          >
            <p>The parent controls whether this letter is open.</p>
          </SealedLetter>
        </div>
        <Button
          size="sm"
          variant="outline"
          aria-pressed={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Reseal example" : "Open example"}
        </Button>
      </Specimen>
    </div>
  );
}

export function ComponentVariants({ slug }: { slug: LibrarySlug }) {
  switch (slug) {
    case "alert-dialog":
    case "toast":
    case "drawer":
    case "status":
    case "disclosure":
    case "dropdown-menu":
    case "popover":
    case "tooltip":
      return <BasicWorkbenchDemo kind={slug} alternate />;
    case "button":
      return <ButtonVariants />;
    case "input":
      return <InputVariants />;
    case "card":
      return <CardVariants />;
    case "alert":
      return <AlertVariants />;
    case "dialog":
      return <DialogVariants />;
    case "tabs":
      return <TabsVariants />;
    case "sealed-letter":
      return <LetterVariants />;
    case "ink-map":
      return <InkMapDemo list />;
    default:
      return <WorkspaceDemo slug={slug} alternate />;
  }
}
