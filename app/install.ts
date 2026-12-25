/** @wizardcn is listed in the shadcn registry directory. Other origins, such as a local server, need the full address. */
export function addCommand(item: string, origin: string) {
	return origin.startsWith("https://")
		? `npx shadcn@latest add @wizardcn/${item}`
		: `npx shadcn@latest add "${origin}/r/${item}.json"`;
}
