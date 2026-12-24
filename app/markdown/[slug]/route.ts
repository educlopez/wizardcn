import { catalog } from "../../(site)/docs/catalog";
import { componentMarkdown, markdown } from "../../agents";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => catalog.map(({ slug }) => ({ slug }));

/** Served at /docs/<slug>.md. */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const entry = catalog.find((item) => item.slug === slug);
	if (!entry) return new Response("Not found", { status: 404 });
	return markdown(await componentMarkdown(entry), "text/markdown", entry.href);
}
