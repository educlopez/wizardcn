import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
const publicDir = new URL("../public/spellwork/", import.meta.url);
const target = new URL(
  "../registry/default/spellwork-core/generated/",
  import.meta.url,
);
await mkdir(target, { recursive: true });
const button = new URL(
  "../registry/default/spellwork-button/generated/",
  import.meta.url,
);
await mkdir(button, { recursive: true });
const engines = [
  "charm-entrances.js",
  "charm-light.js",
  "charm-pickers.js",
];
await Promise.all(
  engines.map((file) =>
    copyFile(new URL(file, publicDir), new URL(file, target)),
  ),
);
const sources = await Promise.all(
  [
    "charm-controls.css",
    "charm-pickers.css",
    "charm-library.css",
    "charm-finish.css",
  ].map((file) => readFile(new URL(file, publicDir), "utf8")),
);
const materials = await readFile(new URL("charm-materials.css", publicDir), "utf8");
await writeFile(
  new URL("spellwork.css", target),
  `/* Generated from the approved Spellwork studies. */\n.spellwork-ui { color-scheme:dark; }\n${materials}\n@scope (.spellwork-ui) {\n${sources.join("\n")}\n}\n`,
);
// The button stands alone, so installing it brings no other component.
await copyFile(
  new URL("charm-button.js", publicDir),
  new URL("charm-button.js", button),
);
await writeFile(
  new URL("charm-button.css", button),
  `/* Generated from the approved Spellwork studies. */\n.spellwork-ui { color-scheme:dark; }\n@scope (.spellwork-ui) {\n${await readFile(new URL("charm-button.css", publicDir), "utf8")}\n}\n`,
);
