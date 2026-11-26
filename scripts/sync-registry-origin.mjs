import { readFile, writeFile } from "node:fs/promises";

for (const name of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(name);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

const file = new URL("../public/r/registry.json", import.meta.url);
const registry = JSON.parse(await readFile(file, "utf8"));
const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  registry.homepage;

const origin = new URL(siteUrl);
if (
  !["https:", "http:"].includes(origin.protocol) ||
  origin.username ||
  origin.password
) {
  throw new Error("SITE_URL must be an HTTP(S) origin without credentials");
}

registry.homepage = origin.origin;

const namespace = `@${registry.name}/`;
const itemNames = new Set(registry.items.map(({ name }) => name));

for (const item of registry.items) {
  if (
    !item.registryDependencies?.some((dependency) =>
      dependency.startsWith(namespace),
    )
  )
    continue;
  item.registryDependencies = item.registryDependencies.map((dependency) => {
    if (!dependency.startsWith(namespace)) return dependency;
    const name = dependency.slice(namespace.length);
    if (!itemNames.has(name))
      throw new Error(`Unknown registry dependency: ${dependency}`);
    return new URL(`/r/${encodeURIComponent(name)}.json`, origin).href;
  });

  const itemFile = new URL(`${item.name}.json`, file);
  const builtItem = JSON.parse(await readFile(itemFile, "utf8"));
  builtItem.registryDependencies = item.registryDependencies;
  await writeFile(itemFile, JSON.stringify(builtItem, null, 2) + "\n");
}

await writeFile(file, JSON.stringify(registry, null, 2) + "\n");
