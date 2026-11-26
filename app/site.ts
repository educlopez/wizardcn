export const site = {
  name: "WizardCN",
  title: "WizardCN — UI components, under a spell",
  description:
    "Installable React components for real products, with a little magic. Try Sealed Letter, an invitation sealed in wax.",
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
