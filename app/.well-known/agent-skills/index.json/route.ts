import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { skills } from "../../../spellwork/skills/names";

export const dynamic = "force-static";

/** Lets `npx skills add` find the skills by domain. The digest tells `npx skills update` when one changed. */
export async function GET() {
	const entries = await Promise.all(
		skills.map(async ({ id }) => {
			const body = await readFile(join(process.cwd(), ".agents/skills", id, "SKILL.md"));
			const description = /^description: >-\n((?: {2}.*\n)+)/m.exec(body.toString("utf8"))?.[1];
			if (!description) throw new Error(`Missing description in ${id}`);
			return {
				name: id,
				type: "skill-md",
				description: description.trim().replace(/\s+/g, " "),
				url: `/spellwork/skills/${id}`,
				digest: `sha256:${createHash("sha256").update(body).digest("hex")}`,
			};
		}),
	);
	return Response.json({
		$schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
		skills: entries,
	});
}
