import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Model a shadcn consumer from the built registry, not the site's client preview.
// This is an offline render regression, not a test of the CLI's HTTP transport.
const repo = fileURLToPath(new URL("../", import.meta.url));
const fixture = await mkdtemp(join(repo, ".owl-post-consumer-"));
const seen = new Set();
const put = async (path, content) => {
  const file = resolve(fixture, path);
  assert(relative(fixture, file) && !relative(fixture, file).startsWith(".."));
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
};

async function install(name) {
  if (seen.has(name)) return;
  seen.add(name);
  const item = JSON.parse(await readFile(join(repo, "public/r", `${name}.json`), "utf8"));
  assert.equal(item.name, name);
  for (const dependency of item.registryDependencies ?? []) {
    const match = new URL(dependency).pathname.match(/^\/r\/([a-z0-9-]+)\.json$/);
    assert(match, `Unsupported registry dependency: ${dependency}`);
    await install(match[1]);
  }
  for (const { target, content } of item.files) {
    assert(target?.startsWith("@components/"), `Unsupported target: ${target}`);
    await put(target.replace(/^@components\//, "components/"), content);
  }
}

try {
  await install("owl-post");
  await put("package.json", JSON.stringify({ name: "wizardcn-owl-post-consumer", private: true }));
  await put("tsconfig.json", JSON.stringify({
    compilerOptions: { target: "ES2018", lib: ["dom", "dom.iterable", "esnext"], strict: true,
      skipLibCheck: true, noEmit: true, module: "esnext", moduleResolution: "bundler",
      resolveJsonModule: true, isolatedModules: true, jsx: "react-jsx", paths: { "@/*": ["./*"] } },
    include: ["**/*.ts", "**/*.tsx", ".next/types/**/*.ts"], exclude: ["node_modules"],
  }));
  await put("next.config.mjs", `export default { turbopack: { root: ${JSON.stringify(repo)} } };`);
  await put("app/layout.tsx", `export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}`);
  // The documented example must work from an App Router Server Component.
  await put("app/page.tsx", `import { OwlPost } from "@/components/wizardcn/owl-post/owl-post";
export default function Page() {
  return <OwlPost postmark="North tower"><p>Your report is ready.</p></OwlPost>;
}`);
  await put("app/callback/page.tsx", `"use client";
import { useState } from "react";
import { OwlPost } from "@/components/wizardcn/owl-post/owl-post";
export default function Page() {
  const [opened, setOpened] = useState(false);
  return <><OwlPost onLetterOpen={() => setOpened(true)}><p>Your report is ready.</p></OwlPost><output>{opened ? "Opened" : "Closed"}</output></>;
}`);
  const build = spawnSync(process.execPath, [join(repo, "node_modules/next/dist/bin/next"), "build"], {
    cwd: fixture, stdio: "inherit", env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  });
  assert.ifError(build.error);
  assert.equal(build.status, 0, "Consumer production build must pass");
  for (const route of ["index", "callback"]) {
    const html = await readFile(join(fixture, ".next/server/app", `${route}.html`), "utf8");
    assert(html.includes("Your report is ready."), `Missing report in ${route}`);
    assert(html.includes("Break the seal to read the letter"), `Missing seal label in ${route}`);
  }
  console.log("Owl Post: registry consumer server and client-callback routes rendered.");
} finally {
  await rm(fixture, { recursive: true, force: true });
}
