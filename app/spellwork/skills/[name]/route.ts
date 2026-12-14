import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { skills } from "../names";
export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ name: string }> },
) {
	const { name } = await params;
	if (!skills.some((skill) => skill.id === name))
		return new Response("Not found", { status: 404 });
	const body = await readFile(
		join(process.cwd(), ".agents/skills", name, "SKILL.md"),
		"utf8",
	);
	return new Response(body, {
		headers: {
			"Content-Type": "text/markdown; charset=utf-8",
			"Content-Disposition": 'attachment; filename="SKILL.md"',
		},
	});
}
