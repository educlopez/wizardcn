"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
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

const swatches = [
  ["Canvas", "canvas"],
  ["Surface", "surface"],
  ["Ink", "text"],
  ["Accent", "accent"],
  ["Border", "border-control"],
  ["Focus", "focus"],
] as const;

export function FoundationDemo() {
  const [theme, setTheme] = useState<"parchment" | "midnight">("midnight");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState(true);
  const email = useRef<HTMLInputElement>(null);
  const wait = useRef<ReturnType<typeof setTimeout> | null>(null);
  const discardButton = useRef<HTMLButtonElement>(null);
  const restoreButton = useRef<HTMLButtonElement>(null);
  const transferDraftFocus = useRef(false);

  useEffect(
    () => () => {
      if (wait.current !== null) clearTimeout(wait.current);
    },
    [],
  );

  useEffect(() => {
    if (!transferDraftFocus.current) return;
    transferDraftFocus.current = false;
    (draft ? discardButton : restoreButton).current?.focus();
  }, [draft]);

  function changeDraft(next: boolean) {
    transferDraftFocus.current = true;
    setDraft(next);
  }

  function invite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const field = email.current;
    if (!field || wait.current !== null) return;
    if (!field.validity.valid) {
      setError("Enter a valid work email.");
      field.focus();
      return;
    }
    setError("");
    setLoading(true);
    setStatus("Preparing invitation…");
    const address = field.value.trim();
    wait.current = setTimeout(() => {
      wait.current = null;
      setLoading(false);
      setStatus(`Invitation to ${address} prepared. No email was sent.`);
    }, 650);
  }

  return (
    <div className="foundation-demo" data-wizardcn-theme={theme}>
      <div className="foundation-bar">
        <div>
          <p className="label">Token preview</p>
          <p>Blue stone, aged brass, and a cold light for focus.</p>
        </div>
        <div className="theme-switch" role="group" aria-label="Preview theme">
          <Button
            size="sm"
            variant={theme === "midnight" ? "primary" : "outline"}
            aria-pressed={theme === "midnight"}
            onClick={() => setTheme("midnight")}
          >
            Midnight
          </Button>
          <Button
            size="sm"
            variant={theme === "parchment" ? "primary" : "outline"}
            aria-pressed={theme === "parchment"}
            onClick={() => setTheme("parchment")}
          >
            Parchment
          </Button>
        </div>
      </div>
      <ul className="swatches">
        {swatches.map(([label, token]) => (
          <li key={token}>
            <span className="swatch" data-token={token} aria-hidden="true" />
            <span>{label}</span>
          </li>
        ))}
      </ul>
      <div className="foundation-grid">
        <Card id="workspace" aria-labelledby="workspace-title">
          <CardHeader>
            <p className="label">Workspace / SaaS</p>
            <CardTitle id="workspace-title">Invite a teammate</CardTitle>
            <CardDescription>
              Give someone a seat in your editorial workspace.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="invite-form" noValidate onSubmit={invite}>
              <div className="field">
                <label htmlFor="demo-invite-email">Work email</label>
                <Input
                  ref={email}
                  id="demo-invite-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@company.com"
                  required
                  aria-invalid={error ? true : undefined}
                  aria-describedby="demo-invite-help"
                  onChange={(event) => {
                    if (error && event.currentTarget.validity.valid)
                      setError("");
                    if (!loading && status) setStatus("");
                  }}
                />
                <p id="demo-invite-help" data-error={error ? true : undefined}>
                  {error || "This is a demo. No email will be sent."}
                </p>
              </div>
              <div className="field">
                <label htmlFor="demo-workspace">Workspace</label>
                <Input
                  id="demo-workspace"
                  value="The Scriptorium"
                  density="compact"
                  variant="filled"
                  readOnly
                />
              </div>
              <Button type="submit" loading={loading}>
                {loading ? "Preparing…" : "Prepare invitation"}
              </Button>
              <p className="form-status" role="status">
                {status}
              </p>
            </form>
          </CardContent>
        </Card>
        <Card id="plan" variant="featured" aria-labelledby="plan-title">
          <CardHeader>
            <p className="label">Pricing / Landing</p>
            <CardTitle id="plan-title">The Studio</CardTitle>
            <CardDescription>
              For a small team putting good work into the world.
            </CardDescription>
          </CardHeader>
          <CardContent className="plan-body">
            <p className="plan-price">
              $19 <span>/ seat / month</span>
            </p>
            <ul>
              <li>Shared workspaces</li>
              <li>Guest invitations</li>
              <li>Unlimited drafts</li>
            </ul>
          </CardContent>
          <CardFooter>
            <ButtonLink href="#workspace" size="lg">
              Try an invitation
            </ButtonLink>
            <ButtonLink href="#foundation-install" variant="ghost" size="sm">
              Install UI
            </ButtonLink>
          </CardFooter>
        </Card>
      </div>
      <Card variant="outline" density="compact" className="state-sample">
        <CardHeader>
          <CardTitle>Draft controls</CardTitle>
          <CardDescription>
            Secondary, destructive and disabled actions in a real setting.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="field">
            <label htmlFor="demo-access">Managed access</label>
            <Input
              id="demo-access"
              value="Managed by your organization"
              variant="filled"
              disabled
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button
            ref={discardButton}
            variant="destructive"
            size="sm"
            disabled={!draft}
            onClick={() => changeDraft(false)}
          >
            Discard demo draft
          </Button>
          <Button
            ref={restoreButton}
            variant="secondary"
            size="sm"
            disabled={draft}
            onClick={() => changeDraft(true)}
          >
            Restore demo draft
          </Button>
          <span className="draft-status" role="status">
            {draft ? "Draft available." : "Draft discarded locally."}
          </span>
        </CardFooter>
      </Card>
    </div>
  );
}
