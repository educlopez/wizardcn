# Navigation and data

## Tabs

Use [SpellworkTabs](../../registry/default/spellwork-tabs/spellwork-tabs.tsx) to switch panels within one view. Use links, Sidebar or Navigation Menu for destinations; use Toggle Group for pressed choices that do not replace a panel.

```text
Variant within a single view?
├─ Default → engraved
├─ Underline with less visual framing → ink
└─ Bound page treatment → folio
```

Those are all variants. Orientation defaults to `horizontal`; `vertical` is the other option. Uncontrolled tabs start at the first enabled tab when `defaultValue` is omitted.

```tsx
// Correct: the chapter renderer in folio-chapters.tsx uses engraved tabs.
<SpellworkTabs label={`${title} demos`} variant="engraved" value={active} onValueChange={pick}
  tabs={beats.map(({ id, tab, demo }) => ({ value: id, label: tab, content: <div className={s.demo}>{demo}</div> }))} />
// Incorrect: a route switch is navigation, and "ghost" doesn't exist.
<SpellworkTabs label="Pages" variant="ghost" tabs={routeTabs} />
```

## Tables, charts and code

```text
What should the user do with the data?
├─ Read exact records → SpellworkTable
├─ Search, sort or page through in-memory records → SpellworkDataTable
├─ Compare a short labeled series → SpellworkChart
├─ Inspect a chart family and axis/legend behavior → SpellworkChartSuite
└─ Copy literal source or a command → SpellworkCodeBlock
```

- [Table](../../registry/default/spellwork-table/spellwork-table.tsx) expects real table children and a `caption`. [Data Table](../../registry/default/spellwork-data-table/spellwork-data-table.tsx) takes data, column accessors and a stable `rowKey`; use numeric accessors for numeric ordering. Its default `pageSize` is 5. Neither provides server pagination or a backend search contract.
- [Code Block](../../registry/default/spellwork-code-block/spellwork-code-block.tsx) layouts are `panel` (default) and `command` (short copy-and-run instructions). The `language` set is `bash`, `tsx`, `json`, `text`; omit it to use the component's command sniffing and TSX fallback. Keep the copy control labeled.

```tsx
// Correct: the install chapter in folio-chapters.tsx.
<SpellworkCodeBlock label="Install Button" language="bash" code={`npx shadcn@latest add "${base}/r/spellwork-button.json"`} />
// Incorrect: a static card loses the keyboard copy and code surface.
<SpellworkCard title="Install Button"><p>{command}</p></SpellworkCard>
```

## Content surfaces

- [Card](../../registry/default/spellwork-card/spellwork-card.tsx) groups related content and has `media`, `description` and `footer` slots. Heading defaults to `h3`; choose the level from document order, not visual size.
- Use [Empty](../../registry/default/spellwork-empty/spellwork-empty.tsx) when a list has no content and [Skeleton](../../registry/default/spellwork-skeleton/spellwork-skeleton.tsx) while expected content is loading. Keep the loading area close to the completed shape to avoid layout shift.
- [Avatar](../../registry/default/spellwork-avatar/spellwork-avatar.tsx) identifies a person or account and needs a name for fallback. Use [Familiar](../../registry/default/spellwork-familiar/spellwork-familiar.tsx) for an animal character or agent, not as the default human portrait.
