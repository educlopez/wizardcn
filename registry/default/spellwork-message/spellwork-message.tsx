import type { ReactNode } from "react";
import { SpellworkBubble } from "../spellwork-bubble/spellwork-bubble";
import { SpellworkAvatar } from "../spellwork-avatar/spellwork-avatar";
export function SpellworkMessage({
	author,
	avatar,
	children,
	align = "start",
	timestamp,
}: {
	author: string;
	avatar?: string;
	children: ReactNode;
	align?: "start" | "end";
	timestamp?: string;
}) {
	return (
		<div className="spellwork-ui">
			<article className="sw-message" data-align={align} aria-label={author}>
				<SpellworkAvatar name={author} src={avatar} />
				<div>
					<header>
						<strong>{author}</strong>
						{timestamp && <span className="sw-muted">{timestamp}</span>}
					</header>
					<SpellworkBubble align={align}>{children}</SpellworkBubble>
				</div>
			</article>
		</div>
	);
}
