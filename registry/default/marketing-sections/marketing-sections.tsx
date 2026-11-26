import type { ReactNode } from "react";
import { SurveyPlate } from "../workspace-styles/survey-plate";
import "../tokens/tokens.css";
import s from "../workspace-styles/workspace.module.css";
export function Hero({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action: ReactNode;
}) {
  return (
    <section className={s.marketing}>
      <SurveyPlate />
      <p className={s.eyebrow}>{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
      {action}
    </section>
  );
}
export function FeatureGrid({
  title,
  items,
}: {
  title: string;
  items: readonly { title: string; body: string; action?: ReactNode }[];
}) {
  return (
    <section className={s.marketing}>
      <h2>{title}</h2>
      <div className={s.tiles}>
        {items.map((i) => (
          <article key={i.title}>
            <h3>{i.title}</h3>
            <p>{i.body}</p>
            {i.action}
          </article>
        ))}
      </div>
    </section>
  );
}
export function FAQ({
  items,
}: {
  items: readonly { question: string; answer: string }[];
}) {
  return (
    <section className={s.marketing}>
      <h2>Preguntas frecuentes</h2>
      {items.map((i) => (
        <details key={i.question}>
          <summary>{i.question}</summary>
          <p>{i.answer}</p>
        </details>
      ))}
    </section>
  );
}
export function CallToAction({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className={s.marketing}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
