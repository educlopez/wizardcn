import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SpellworkCodeBlock } from "@/registry/default/spellwork-code-block/spellwork-code-block";
import { skills } from "./names";
import s from "../spellwork.module.css";
export const metadata = { title: "Skills · Spellwork" };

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
			<p className={s.kicker}>Agent documentation</p>
			<h1>Skills</h1>
			<p className={s.lead}>
				Reusable instructions for designing with Spellwork and creating the
				imagery around it.
			</p>
			{skills.map((skill, i) => (
				<section key={skill.id} style={{ marginBlock: "2rem" }}>
					<h2>{skill.title}</h2>
					<p>{skill.detail}</p>
					<p>
						<a href={"/spellwork/skills/" + skill.id}>Download SKILL.md</a>
					</p>
					<SpellworkCodeBlock
						language="text"
						label={skill.id}
						code={source[i]}
					/>
				</section>
			))}
		</main>
	);
}
