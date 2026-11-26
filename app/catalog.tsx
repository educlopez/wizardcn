"use client";
import { FloorPlan } from "./components/ink-map-demo";

import { useState } from "react";
import Link from "next/link";
import { libraryGroups, libraryItems } from "./library-data";
import { Button, ButtonLink } from "@/registry/default/button/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/card/card";
import { Alert, AlertTitle } from "@/registry/default/alert/alert";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/tabs/tabs";
import { Input } from "@/registry/default/input/input";

const groups = ["All", ...libraryGroups] as const;

export function Catalog({
  placement = "landing",
}: {
  placement?: "landing" | "index";
}) {
  const [group, setGroup] = useState<(typeof groups)[number]>("All");
  const onLanding = placement === "landing";
  const visible =
    group === "All"
      ? libraryItems
      : libraryItems.filter((item) => item.group === group);

  return (
    <section
      className={onLanding ? "landing-section" : "library-catalog"}
      id="library"
      aria-labelledby="catalog-title"
    >
      <div className="component-head landing-section-head">
        <div>
          <p className="label">{onLanding ? "02 / Catalog" : "The entries"}</p>
          <h2 id="catalog-title">
            {onLanding ? "The library" : "Browse components"}
          </h2>
        </div>
        {onLanding ? (
          <Link href="/components">
            Browse library <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <a href="/r/registry.json">
            Registry JSON <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
      {!onLanding && (
        <div
          className="catalog-filters"
          role="group"
          aria-label="Filter the component catalog"
        >
          {groups.map((name) => (
            <Button
              key={name}
              size="sm"
              variant={group === name ? "outline" : "ghost"}
              aria-pressed={group === name}
              onClick={() => setGroup(name)}
            >
              {name}
            </Button>
          ))}
        </div>
      )}
      <ul className="catalog-grid">
        {visible.map((item) => (
          <li key={item.slug}>
            <Card className="catalog-card">
              <CardContent className="catalog-preview" data-preview={item.slug}>
                {["Forms", "Data", "Marketing"].includes(item.group) ||
                ["sidebar", "navbar"].includes(item.slug) ? (
                  <ButtonLink variant="outline" href={item.href}>
                    Preview {item.title}
                  </ButtonLink>
                ) : null}
                {item.slug === "button" && (
                  <ButtonLink href={item.href}>Open archive</ButtonLink>
                )}
                {item.slug === "input" && (
                  <Input
                    aria-label="Input sample"
                    value="The Scriptorium"
                    readOnly
                  />
                )}
                {item.slug === "card" && (
                  <Card variant="featured" density="compact">
                    <CardTitle as="h4">The Studio</CardTitle>
                    <CardDescription>Featured frame</CardDescription>
                  </Card>
                )}
                {item.slug === "alert" && (
                  <Alert variant="info">
                    <AlertTitle>Archive notice</AlertTitle>
                  </Alert>
                )}
                {item.slug === "dialog" && (
                  <ButtonLink href={item.href} variant="outline">
                    Inspect dialog
                  </ButtonLink>
                )}
                {item.slug === "tabs" && (
                  <Tabs defaultValue="index">
                    <TabsList aria-label="Sample archive tabs">
                      <TabsTrigger value="index">Index</TabsTrigger>
                      <TabsTrigger value="notes">Notes</TabsTrigger>
                    </TabsList>
                    <TabsContent value="index">Recent entries</TabsContent>
                    <TabsContent value="notes">Shared notes</TabsContent>
                  </Tabs>
                )}
                {item.slug === "ink-map" && (
                  <svg
                    aria-hidden="true"
                    className="catalog-map"
                    viewBox="0 0 800 500"
                  >
                    <FloorPlan />
                  </svg>
                )}
                {item.slug === "sealed-letter" && (
                  <span className="catalog-seal" aria-hidden="true">
                    <span />
                  </span>
                )}
              </CardContent>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.summary}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Link href={item.href} aria-label={`Explore ${item.title}`}>
                  Explore <span aria-hidden="true">→</span>
                </Link>
                <a
                  href={item.registryPath}
                  aria-label={`${item.title} registry JSON`}
                >
                  JSON
                </a>
              </CardFooter>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
