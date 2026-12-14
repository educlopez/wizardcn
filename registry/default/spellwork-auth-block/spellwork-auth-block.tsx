"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import { SpellworkInput } from "../spellwork-input/spellwork-input";
import { SpellworkButton } from "../spellwork-button/spellwork-button";
import { SpellworkAlert } from "../spellwork-alert/spellwork-alert";
import "../spellwork-core/generated/spellwork.css";

export type AuthProvider = "Google" | "GitHub" | "Apple" | "Meta";
export type AuthValues = { email: string; name?: string; password?: string };
const vendors = {
	1: ["Google"],
	2: ["GitHub"],
	3: ["Apple", "Google"],
	4: ["Apple", "Google", "Meta"],
	5: ["Apple", "Google"],
} as const;
export function SpellworkAuthBlock({
	mode,
	variant = 1,
	media,
	alternativeHref,
	resetHref,
	onEmail,
	onProvider,
}: {
	mode: "login" | "signup";
	variant?: 1 | 2 | 3 | 4 | 5;
	media?: ReactNode;
	alternativeHref: string;
	resetHref?: string;
	onEmail: (values: AuthValues) => void | Promise<void>;
	onProvider?: (provider: AuthProvider) => void | Promise<void>;
}) {
	const create = mode === "signup",
		emailOnly = variant === 5,
		split = variant === 2 || variant === 4;
	const [pending, setPending] = useState(false),
		[error, setError] = useState(""),
		[invalidConfirm, setInvalidConfirm] = useState(false);
	const labels = variant === 3 && create ? [] : vendors[variant];
	async function run(start: () => void | Promise<void>) {
		setError("");
		setPending(true);
		try {
			await start();
		} catch {
			setError("Could not continue. Check your details and try again.");
		} finally {
			setPending(false);
		}
	}
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		const email = String(data.get("email") ?? ""),
			password = String(data.get("password") ?? ""),
			name = String(data.get("name") ?? "");
		if (create && !emailOnly && password !== data.get("confirm")) {
			setInvalidConfirm(true);
			const confirm = event.currentTarget.elements.namedItem("confirm");
			if (confirm instanceof HTMLElement) confirm.focus();
			return;
		}
		setInvalidConfirm(false);
		await run(() =>
			onEmail({
				email,
				...(name && { name }),
				...(!emailOnly && { password }),
			}),
		);
	}
	const socials = onProvider && labels.length > 0 && (
		<div className="sw-auth-providers">
			{labels.map((provider) => (
				<SpellworkButton
					key={provider}
					quiet
					disabled={pending}
					onClick={() => run(() => onProvider(provider))}
				>
					Continue with {provider}
				</SpellworkButton>
			))}
		</div>
	);
	return (
		<div className="spellwork-ui">
			<div
				className="sw-auth-shell"
				data-layout={
					split && media ? "split" : variant === 3 ? "muted" : "center"
				}
			>
				<form
					className="sw-surface sw-auth-form"
					onSubmit={submit}
					aria-label={create ? "Sign up" : "Log in"}
				>
					<header>
						<p className="sw-muted">Spellwork workspace</p>
						<h3 className="sw-title">
							{create ? "Create your account" : "Log in to your account"}
						</h3>
					</header>
					{variant === 3 && socials}
					{create && !emailOnly && (
						<SpellworkInput
							name="name"
							label="Full name"
							autoComplete="name"
							required
							disabled={pending}
						/>
					)}
					<SpellworkInput
						name="email"
						label="Email"
						type="email"
						autoComplete="email"
						required
						disabled={pending}
					/>
					{!emailOnly && (
						<SpellworkInput
							name="password"
							label="Password"
							type="password"
							autoComplete={create ? "new-password" : "current-password"}
							minLength={create ? 8 : undefined}
							hint={create ? "At least eight characters." : undefined}
							required
							disabled={pending}
						/>
					)}
					{create && !emailOnly && (
						<SpellworkInput
							name="confirm"
							label="Confirm password"
							type="password"
							autoComplete="new-password"
							error={invalidConfirm ? "The passwords do not match." : undefined}
							onChange={() => setInvalidConfirm(false)}
							required
							disabled={pending}
						/>
					)}
					{!create && !emailOnly && resetHref && (
						<a href={resetHref}>Forgot your password?</a>
					)}
					<SpellworkButton type="submit" disabled={pending}>
						{pending ? "Working…" : create ? "Create account" : "Log in"}
					</SpellworkButton>
					{variant !== 3 && socials}
					{error && (
						<SpellworkAlert
							title={error}
							tone="danger"
							announcement="assertive"
						/>
					)}
					<p className="sw-muted">
						{create ? "Already have an account?" : "New to the archive?"}{" "}
						<a href={alternativeHref}>{create ? "Log in" : "Sign up"}</a>
					</p>
				</form>
				{split && media && <div className="sw-auth-media">{media}</div>}
			</div>
		</div>
	);
}
