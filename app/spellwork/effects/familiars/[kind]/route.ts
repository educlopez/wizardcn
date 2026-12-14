import definitions from "@/registry/default/spellwork-familiar/familiar-definitions.json";

export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ kind: string }> },
) {
	const { kind } = await params;
	if (!Object.hasOwn(definitions, kind))
		return new Response("Not found", { status: 404 });
	const definition = definitions[kind as keyof typeof definitions];
	return new Response(JSON.stringify(definition), {
		headers: {
			"Content-Type": "application/json; charset=utf-8",
			"Content-Disposition": `attachment; filename="spellwork-${kind}.json"`,
		},
	});
}
