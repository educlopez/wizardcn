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
  "alert-dialog": {
    group: "Feedback",
    summary: "Explicit confirmation with the safe action focused first.",
    usage: `import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogCancel, AlertDialogAction } from "@/components/wizardcn/alert-dialog/alert-dialog";

export function RemoveDraft() {
  return <AlertDialog><AlertDialogTrigger>Discard draft</AlertDialogTrigger><AlertDialogContent>
    <AlertDialogTitle>Discard draft?</AlertDialogTitle><AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
    <AlertDialogCancel>Keep draft</AlertDialogCancel><AlertDialogAction>Discard</AlertDialogAction>
  </AlertDialogContent></AlertDialog>;
}`,
    note: "Keep both cancel and confirm available. Use a regular dialog for routine, non-confirmation content.",
  },
  toast: {
    group: "Feedback",
    summary:
      "Brief dismissible feedback with keyboard access to the notification viewport.",
    usage: `import { ToastProvider, Toast, ToastTitle, ToastClose, ToastViewport } from "@/components/wizardcn/toast/toast";

export function SavedNotice({ open }: { open: boolean }) {
  return <ToastProvider><Toast open={open}><ToastTitle>Saved</ToastTitle><ToastClose>Dismiss</ToastClose></Toast><ToastViewport /></ToastProvider>;
}`,
    note: "Use one provider and viewport per application area. Pair controlled open with onOpenChange; never rely on a toast for an error that requires action.",
  },
  drawer: {
    group: "Feedback",
    summary: "Side and bottom sheets with keyboard focus management.",
    usage:
      'import { Drawer, DrawerTrigger, DrawerContent, DrawerTitle, DrawerDescription } from "@/components/wizardcn/drawer/drawer";\n\nexport function Example() {\n  return <Drawer><DrawerTrigger>Settings</DrawerTrigger><DrawerContent><DrawerTitle>Settings</DrawerTitle><DrawerDescription>Edit this workspace.</DrawerDescription></DrawerContent></Drawer>;\n}',
    note: "Use side=start, end or bottom. Keep the title and description available to assistive technology.",
  },
  status: {
    group: "Feedback",
    summary:
      "Badges, progress, loading placeholders, empty states and live notices.",
    usage:
      'import { Badge, Progress } from "@/components/wizardcn/status/status";\n\nexport function Example() {\n  return <><Badge tone="success">Ready</Badge><Progress label="Storage used" value={42} /></>;\n}',
    note: "Mount StatusNotice before adding text. Skeleton is decorative; label the surrounding loading state.",
  },
  disclosure: {
    group: "Navigation",
    summary:
      "Native collapsible sections with a brass hinge and optional single-open grouping.",
    usage:
      'import { Disclosure } from "@/components/wizardcn/disclosure/disclosure";\n\nexport function Example() {\n  return <Disclosure label="Workspace access">Invite members to share access.</Disclosure>;\n}',
    note: "Use the same name on sibling disclosures to group them; use a different name for each separate group.",
  },
  "dropdown-menu": {
    group: "Navigation",
    summary:
      "An action menu with arrow navigation, typeahead and focus return.",
    usage:
      'import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/wizardcn/dropdown-menu/dropdown-menu";\n\nexport function Example() {\n  return <DropdownMenu><DropdownMenuTrigger>Actions</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Open report</DropdownMenuItem></DropdownMenuContent></DropdownMenu>;\n}',
    note: "Use onSelect for actions and asChild for links. Put forms inside a popover or drawer instead.",
  },
  popover: {
    group: "Feedback",
    summary: "An anchored panel for settings, filters and lightweight actions.",
    usage:
      'import { Popover, PopoverTrigger, PopoverContent } from "@/components/wizardcn/popover/popover";\n\nexport function Example() {\n  return <Popover><PopoverTrigger>Filters</PopoverTrigger><PopoverContent aria-label="Filters">Choose a date range.</PopoverContent></Popover>;\n}',
    note: "Give the panel an accessible name; pass theme explicitly if its portal should use parchment.",
  },
  tooltip: {
    group: "Feedback",
    summary: "Supplementary information for hover and keyboard focus.",
    usage:
      'import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/wizardcn/tooltip/tooltip";\n\nexport function Example() {\n  return <TooltipProvider><Tooltip><TooltipTrigger>Workspace access</TooltipTrigger><TooltipContent>Invitation only</TooltipContent></Tooltip></TooltipProvider>;\n}',
    note: "Do not put interactive controls or essential information inside a tooltip.",
  },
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
      "Native fields, select, textarea, checkbox, radio, slider, file input and switch with a shared WizardCN finish.",
    usage: `import { Field, Select } from "@/components/wizardcn/form-controls/form-controls";

export function Example() {
  return <Field label="Team"><Select name="team"><option>Atlas</option></Select></Field>;
}`,
    note: "Pass one labelable control to Field. Set hint and error for programmatic descriptions; pass name for native FormData. FileInput only selects files; it never uploads.",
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
  .filter(
    (item) =>
      item.type === "registry:component" && !item.name.startsWith("spellwork-"),
  )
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
