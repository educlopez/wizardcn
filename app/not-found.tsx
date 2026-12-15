import Link from "next/link";
import s from "./spellwork/spellwork.module.css";

export default function NotFound() {
	return (
		<div className={s.shell}>
			<main className={s.wideMain}>
				<p className={s.kicker}>404</p>
				<h1>Page not found</h1>
				<p className={s.lead}>This address doesn’t point to a page in the library.</p>
				<Link href="/spellwork/docs">Browse the component catalog</Link>
			</main>
		</div>
	);
}
