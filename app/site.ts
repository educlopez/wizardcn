export const site = {
  name: "Wizardcn",
  title: "Wizardcn: magical React components for shadcn/ui",
  description:
    "76 free React components from a school of magic, built on shadcn/ui: a letter with a wax seal, a map that unfolds and potions instead of progress bars.",
  image: "/social/og-image.png",
  imageAlt:
    "Wizardcn: UI components, under a spell. A letter sealed in burgundy wax on a desk at night, under the shadow of an owl.",
};

const configuredOrigin =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

const origin = new URL(configuredOrigin ?? "http://localhost:3000");
if (
  !["https:", "http:"].includes(origin.protocol) ||
  origin.username ||
  origin.password
) {
  throw new Error("SITE_URL must be an HTTP(S) origin without credentials");
}

export const siteOrigin = origin.origin;
