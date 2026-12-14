"use client";
import { useId, useRef, useState } from "react";
import { useSpark } from "../spellwork-core/runtime";
type Question = { id: string; label: string; optional?: boolean } & (
	| { type: "text" }
	| {
			type: "single" | "multiple";
			options: readonly { value: string; label: string }[];
	  }
);
type Answers = Record<string, string | string[]>;
export function SpellworkQuestionnaire({
	questions,
	onComplete,
}: {
	questions: readonly Question[];
	onComplete: (answers: Answers) => void;
}) {
	const id = useId(),
		[index, setIndex] = useState(0),
		[answers, setAnswers] = useState<Answers>({});
	const form = useRef<HTMLDivElement>(null),
		cast = useSpark();
	const question = questions[Math.min(index, questions.length - 1)];
	if (!question) return null;
	const current = answers[question.id],
		ready =
			question.optional ||
			(typeof current === "string"
				? Boolean(current.trim())
				: Boolean(current?.length));
	const set = (value: string | string[]) =>
		setAnswers((previous) => ({ ...previous, [question.id]: value }));
	return (
		<form
			className="spellwork-ui"
			onSubmit={(event) => {
				event.preventDefault();
				if (!ready) return;
				if (index + 1 >= questions.length) {
					cast.current?.(form.current, "lattice", { tone: "wax" });
					onComplete(answers);
				} else {
					cast.current?.(form.current, "leaf", { tone: "feather" });
					setIndex(index + 1);
				}
			}}
		>
			<div ref={form} className="sw-surface sw-question">
				<p className="sw-muted" role="status">
					Question {index + 1} of {questions.length}: {question.label}
				</p>
				<fieldset key={question.id}>
					<legend>
						{question.label}
						{question.optional && " (optional)"}
					</legend>
					{question.type === "text" ? (
						<textarea
							aria-label={question.label}
							value={typeof current === "string" ? current : ""}
							onChange={(event) => set(event.target.value)}
						/>
					) : (
						question.options.map((option) => (
							<label key={option.value} className="sw-inline">
								<input
									type={question.type === "single" ? "radio" : "checkbox"}
									name={id + question.id}
									value={option.value}
									checked={
										Array.isArray(current)
											? current.includes(option.value)
											: current === option.value
									}
									onChange={(event) => {
										if (question.type === "single") set(option.value);
										else {
											const picks = Array.isArray(current) ? current : [];
											set(
												event.target.checked
													? [...picks, option.value]
													: picks.filter((v) => v !== option.value),
											);
										}
									}}
								/>
								{option.label}
							</label>
						))
					)}
				</fieldset>
				<div className="sw-inline">
					<button
						type="button"
						className="sw-tab"
						disabled={index === 0}
						onClick={() => {
							cast.current?.(form.current, "leaf", {
								tone: "feather",
								reverse: true,
							});
							setIndex(index - 1);
						}}
					>
						Back
					</button>
					<button type="submit" className="sw-tab" disabled={!ready}>
						{index + 1 >= questions.length ? "Submit answers" : "Continue"}
					</button>
				</div>
			</div>
		</form>
	);
}
