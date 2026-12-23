/** Set to true once @wizardcn is listed in the shadcn registry directory. Until then the CLI needs the full address. */
const listed = false;

export function addCommand(item: string, origin: string) {
	return listed && origin.startsWith("https://")
		? `npx shadcn@latest add @wizardcn/${item}`
		: `npx shadcn@latest add "${origin}/r/${item}.json"`;
}
