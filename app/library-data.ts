import registry from "@/registry.json";

export const libraryGroups = [
  "Foundations",
  "Feedback",
  "Navigation",
  "Signature",
  "Forms",
  "Data",
  "Marketing",
] as const;
export type LibraryGroup = (typeof libraryGroups)[number];

type Documentation = {
  group: LibraryGroup;
  summary: string;
  usage: string;
  note: string;
};

const copy = {
  sidebar: {
    group: "Navigation",
    summary: "Section navigation with real links and a current location.",
    usage: `import { Sidebar } from "@/components/wizardcn/sidebar/sidebar";

export function Example() {
  return <Sidebar title="Workspace" links={[{ label: "Reports", href: "/reports" }]} />;
}`,
    note: "Section navigation with real links and a current location. See it in the Scriptorium templates.",
  },
  navbar: {
    group: "Navigation",
    summary: "Responsive brand and primary navigation with an optional action.",
    usage: `import { Navbar } from "@/components/wizardcn/navbar/navbar";

export function Example() {
  return <Navbar brand="Studio" home="/" links={[{ label: "Reports", href: "/reports" }]} />;
}`,
    note: "Responsive brand and primary navigation with an optional action. See it in the Scriptorium templates.",
  },
  "form-controls": {
    group: "Forms",
    summary:
      "Labeled fields, select, textarea, checkbox, radio group and switch built on native controls.",
    usage: `import { Field, Select } from "@/components/wizardcn/form-controls/form-controls";

export function Example() {
  return <Field label="Team"><Select name="team"><option>Atlas</option></Select></Field>;
}`,
    note: "Labeled fields, select, textarea, checkbox, radio group and switch built on native controls. See it in the Scriptorium templates.",
  },
  table: {
    group: "Data",
    summary:
      "A semantic table with a caption and a horizontally scrollable container.",
    usage: `import { Table } from "@/components/wizardcn/table/table";

export function Example() {
  return <Table caption="Reports"><thead><tr><th>Subject</th></tr></thead><tbody><tr><td>Weekly report</td></tr></tbody></Table>;
}`,
    note: "A semantic table with a caption and a horizontally scrollable container. See it in the Scriptorium templates.",
  },
  filters: {
    group: "Data",
    summary: "Controlled search, category selection and reset for collections.",
    usage: `"use client";
import {useState} from "react";
import { Filters } from "@/components/wizardcn/filters/filters";

export function Example() {
  const [query,setQuery]=useState(""), [value,setValue]=useState("");
  return <Filters query={query} setQuery={setQuery} value={value} setValue={setValue} options={["Read", "Unread"]} />;
}`,
    note: "Controlled search, category selection and reset for collections. See it in the Scriptorium templates.",
  },
  "data-table": {
    group: "Data",
    summary:
      "Client-side sorting and pagination with an empty state and typed columns.",
    usage: `"use client";
import { DataTable } from "@/components/wizardcn/data-table/data-table";

export function Example() {
  return <DataTable caption="Inventory" rows={[{ id: "atlas", total: 7 }]} rowKey={r => r.id} columns={[{id: "total", label: "Total", value: r => r.total}]} />;
}`,
    note: "Client-side sorting and pagination with an empty state and typed columns. See it in the Scriptorium templates.",
  },
  charts: {
    group: "Data",
    summary: "Bar and line charts with an accessible list of values.",
    usage: `import { Chart } from "@/components/wizardcn/charts/charts";

export function Example() {
  return <Chart title="Reports" data={[{label:"Atlas", value:7}]} kind="bar" />;
}`,
    note: "Bar and line charts with an accessible list of values. See it in the Scriptorium templates.",
  },
  "marketing-sections": {
    group: "Marketing",
    summary:
      "Composable landing hero, feature and plan grids, FAQ and final call to action.",
    usage: `import { FAQ } from "@/components/wizardcn/marketing-sections/marketing-sections";

export function Example() {
  return <FAQ items={[{question:"How does it work?", answer:"Open the workspace."}]} />;
}`,
    note: "Composable landing hero, feature and plan grids, FAQ and final call to action. See it in the Scriptorium templates.",
  },

  button: {
    group: "Foundations",
    summary:
      "Native actions and links, with a stamped brass primary and clear loading states.",
    usage: `import { Button, ButtonLink } from "@/components/wizardcn/button/button";

export function ArchiveActions() {
  return (
    <>
      <Button type="submit">Save entry</Button>
      <ButtonLink href="/archive" variant="outline">
        Browse the archive
      </ButtonLink>
    </>
  );
}`,
    note: 'Button defaults to type="button". Set type="submit" inside a form, use loading for an in-flight action, and use ButtonLink for navigation.',
  },
  input: {
    group: "Foundations",
    summary:
      "Readable native text fields with a recessed edge and distinct error, read-only and disabled states.",
    usage: `import { Input } from "@/components/wizardcn/input/input";

export function EmailField() {
  return (
    <div>
      <label htmlFor="email">Work email</label>
      <Input id="email" name="email" type="email"
        autoComplete="email" aria-describedby="email-help" required />
      <p id="email-help">Use the address for your workspace.</p>
    </div>
  );
}`,
    note: "Always pair the input with a label. Use aria-invalid and a described error after validation; a placeholder is not a label.",
  },
  card: {
    group: "Foundations",
    summary:
      "Composable stone panels, from a simple outline to a double engraved frame.",
    usage: `import {
  Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter,
} from "@/components/wizardcn/card/card";

export function StudioCard() {
  return (
    <Card variant="featured">
      <CardHeader>
        <CardTitle as="h2">The Studio</CardTitle>
        <CardDescription>A workspace for your team.</CardDescription>
      </CardHeader>
      <CardContent>Shared projects and guest invitations.</CardContent>
      <CardFooter><a href="/plans">Compare plans</a></CardFooter>
    </Card>
  );
}`,
    note: "Card is not itself interactive. Put links or buttons inside; choose a CardTitle heading level that fits the surrounding page.",
  },
  alert: {
    group: "Feedback",
    summary:
      "A parchment letter with a wax seal, optional owl delivery, and a quiet panel for everyday feedback.",
    usage: `import { Alert, AlertDescription, AlertTitle } from "@/components/wizardcn/alert/alert";

export function ShareNotice() {
  return (
    <Alert variant="warning" delivery="owl" postmark="Workspace correspondence">
      <AlertTitle>Share link expiring</AlertTitle>
      <AlertDescription>This link expires at the end of the day.</AlertDescription>
    </Alert>
  );
}`,
    note: "Use delivery=owl for a requested report or an invitation. Use deliverySize=compact inside an activity inbox, or standard for a landing. Mount once per new delivery, not on every dashboard refresh. Keep errors, autosaves and urgent notices directly readable with delivery=none. Reduced motion skips flight and drop; openLabel localizes the seal button.",
  },
  dialog: {
    group: "Feedback",
    summary:
      "A modal with an engraved frame, keyboard focus management, and space for real forms.",
    usage: `import {
  Dialog, DialogClose, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/wizardcn/dialog/dialog";

export function ArchiveDetails() {
  return (
    <Dialog>
      <DialogTrigger>View archive details</DialogTrigger>
      <DialogContent variant="engraved" size="md">
        <DialogHeader>
          <DialogTitle>Archive details</DialogTitle>
          <DialogDescription>A shared workspace for correspondence.</DialogDescription>
        </DialogHeader>
        <DialogFooter><DialogClose>Done</DialogClose></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,
    note: "Include DialogTitle and DialogDescription. Use asChild on trigger or close to reuse your own button. The default portal mounts in the body; set theme on DialogContent for a local parchment variant.",
  },
  tabs: {
    group: "Navigation",
    summary:
      "Switch sections with a brass tab rail or a quiet line, using pointer or keyboard.",
    usage: `import {
  Tabs, TabsContent, TabsList, TabsTrigger,
} from "@/components/wizardcn/tabs/tabs";

export function ArchiveSections() {
  return (
    <Tabs defaultValue="overview">
      <TabsList aria-label="Archive sections" variant="engraved">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Recent entries</TabsContent>
      <TabsContent value="members">Workspace members</TabsContent>
    </Tabs>
  );
}`,
    note: "Label the tab list and pair each trigger and panel by value. Arrow keys move between enabled tabs. Choose activationMode=manual if loading a panel is expensive.",
  },
  "sealed-letter": {
    group: "Signature",
    summary:
      "A paper invitation with a breakable wax seal, real HTML content and optional sound.",
    usage: `import { SealedLetter } from "@/components/sealed-letter/sealed-letter";

export function Invitation() {
  return (
    <SealedLetter>
      <h2>Join the editorial workspace</h2>
      <p>You have an invitation from The Scriptorium.</p>
      <a href="/invite">Review invitation</a>
    </SealedLetter>
  );
}`,
    note: "Sound is off by default. Pass sound only after the visitor opts in. Use defaultOpen for an initially visible letter, or open and onOpenChange to manage it from your app.",
  },
  "ink-map": {
    group: "Navigation",
    summary:
      "Follow ink through a parchment floor plan, or browse the same destinations as a list.",
    usage: `import { InkMap } from "@/components/wizardcn/ink-map/ink-map";

export function WorkspaceMap() {
  return <InkMap label="Workspace" destinations={[
    { id: "reports", title: "Reports", href: "/reports", x: 240, y: 175, route: "M400 320 V215 Q400 175 360 175 H240" },
    { id: "team", title: "Team", href: "/team", x: 590, y: 300, route: "M400 320 Q480 300 590 300" },
  ]} />;
}`,
    note: "Use coordinates in an 800 × 500 viewBox. Pass SVG artwork and optional walkers such as { name: 'Alma Vesper', points: [[120, 210], [260, 240], [180, 265]], seconds: 24 }. Each name follows its own footprints. Visitors can pause patrols; reduced motion keeps them still. Destinations remain ordinary links in both views.",
  },
} satisfies Record<string, Documentation>;

export type LibrarySlug = keyof typeof copy;

export const libraryItems = registry.items
  .filter((item) => item.type === "registry:component")
  .map((item) => {
    const slug = item.name as LibrarySlug;
    if (!Object.hasOwn(copy, slug)) {
      throw new Error(`Missing WizardCN documentation for ${item.name}`);
    }
    return {
      ...copy[slug],
      slug,
      title: item.title,
      files: item.files,
      dependencies: item.dependencies ?? [],
      href: `/components/${slug}`,
      registryPath: `/r/${slug}.json`,
      needsTokens: Boolean(
        item.registryDependencies?.includes("@wizardcn/tokens"),
      ),
    };
  });

export function getLibraryItem(slug: string) {
  return libraryItems.find((item) => item.slug === slug);
}
