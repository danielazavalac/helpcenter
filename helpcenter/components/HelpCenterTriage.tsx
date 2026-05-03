import React from "react";
import { triageCards } from "../data/content";
import { Icon } from "./Icon";

/**
 * Journey-stage triage. 4 cards, one per behavioral lifecycle stage.
 * 1-up on mobile, 2-up at md, 4-up at lg. Cards are entirely clickable.
 */
export function HelpCenterTriage() {
  return (
    <section
      id="triage"
      className="bg-[var(--hc-background)] py-16 md:py-24"
      aria-labelledby="triage-title"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-[var(--hc-primary-700)]">
            Where to start
          </p>
          <h2
            id="triage-title"
            className="mt-3 scroll-m-20 text-3xl font-normal tracking-tight text-[var(--hc-foreground)] sm:text-4xl"
          >
            Pick the path that fits where you are
          </h2>
          <p className="mt-4 text-base leading-6 text-[var(--hc-muted-foreground)]">
            Most questions cluster into four stages of working with Taxfyle.
            Pick yours to jump straight to relevant help.
          </p>
        </header>

        <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {triageCards.map((card) => (
            <li key={card.id}>
              <a
                href={card.cta.href}
                className="hc-card-hover group flex h-full flex-col rounded-2xl border border-[var(--hc-border)] bg-white p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hc-primary)] focus-visible:ring-offset-2"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--hc-primary-50)] text-[var(--hc-primary-700)]">
                  <Icon name={card.icon} className="h-6 w-6" />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[var(--hc-muted-foreground)]">
                  {card.share}
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-normal text-[var(--hc-foreground)]">
                  {card.title}
                </h3>
                <p className="mt-2 flex-1 text-base leading-6 text-[var(--hc-muted-foreground)]">
                  {card.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--hc-primary-700)]">
                  {card.cta.label}
                  <ArrowRight />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
      aria-hidden
    >
      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
