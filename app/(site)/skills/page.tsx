import { page } from "../../seo";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { SpellworkCodeBlock } from "@/registry/default/spellwork-code-block/spellwork-code-block";
import { siteOrigin } from "../../site";
import { skills } from "./names";
import s from "../spellwork.module.css";
export const metadata = page({
	path: "/skills",
	title: "Skills for coding agents",
	description: "Two instruction files that teach Claude Code, Codex or Cursor to build and draw with Wizardcn. Install them with one command.",
});

export default async function SkillsPage() {
	const source = await Promise.all(
		skills.map((skill) =>
			readFile(
				join(process.cwd(), ".agents/skills", skill.id, "SKILL.md"),
				"utf8",
			),
		),
	);
	return (
		<main className={s.wideMain} id="spellwork-content" tabIndex={-1}>
			<h1>Skills</h1>
			<p className={s.lead}>
				Two instruction files that teach an agent to build with Wizardcn: which
				component to pick, which material it is made of, and how to draw for it.
				Run <code>npx skills update</code> later to get the latest version.
			</p>
			<div className={s.skillCommand}>
				<SpellworkCodeBlock
					language="bash"
					label="install skills"
					layout="command"
					code={`npx skills add ${new URL(siteOrigin).host}`}
				/>
			</div>
			{skills.map((skill, i) => (
				<section key={skill.id} className={s.skill} aria-labelledby={skill.id}>
					<div>
						<h2 id={skill.id}>{skill.title}</h2>
						<p>{skill.detail}</p>
						<SpellworkButton quiet href={"/skills/" + skill.id}>
							Download SKILL.md
						</SpellworkButton>
					</div>
					<div className={s.skillCode}>
						<SpellworkCodeBlock
							language="bash"
							label={"install only " + skill.id}
							layout="command"
							code={`npx skills add ${new URL(siteOrigin).host} --skill ${skill.id}`}
						/>
						<SpellworkCodeBlock language="text" label="SKILL.md" code={source[i]} />
					</div>
				</section>
			))}
		</main>
	);
}
