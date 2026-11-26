"use client";

import { useState } from "react";
import { Button } from "@/registry/default/button/button";
import { InstallCommand } from "./install-command";

const managerCommands = {
  npm: "npx shadcn@latest",
  pnpm: "pnpm dlx shadcn@latest",
  bun: "bunx --bun shadcn@latest",
  yarn: "yarn dlx shadcn@latest",
};

export function LandingInstall({
  itemUrl,
  id = "install",
}: {
  itemUrl: string;
  id?: string;
}) {
  const [manager, setManager] = useState<keyof typeof managerCommands>("npm");

  return (
    <div className="quick-install" id={id}>
      <div className="quick-install-head">
        <p className="label">Install a component</p>
        <div
          className="manager-switch"
          role="group"
          aria-label="Package manager"
        >
          {(
            Object.keys(managerCommands) as Array<keyof typeof managerCommands>
          ).map((name) => (
            <Button
              key={name}
              variant={manager === name ? "outline" : "ghost"}
              size="sm"
              aria-pressed={manager === name}
              onClick={() => setManager(name)}
            >
              {name}
            </Button>
          ))}
        </div>
      </div>
      <InstallCommand
        key={manager}
        command={`${managerCommands[manager]} add "${itemUrl}"`}
      />
      <p className="install-prereq">
        Run from a project with a shadcn configuration.
      </p>
    </div>
  );
}
