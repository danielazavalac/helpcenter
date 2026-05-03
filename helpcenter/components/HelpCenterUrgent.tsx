import React from "react";
import { urgentIntake } from "../data/content";

/**
 * High-contrast urgent help band. Maps to the 11.5% of inquiries that are
 * IRS / state notice escalations. Uses danger styling so it doesn't get
 * lost between the calmer category and contact sections.
 */
export function HelpCenterUrgent() {
  return (
    <section
      id="urgent"
      className="bg-[var(--hc-danger-bg)] py-16 md:py-20"
      aria-labelledby="urgent-title"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="grid items-start gap-8 rounded-3xl border border-[var(--hc-danger-border)] bg-white p-8 shadow-sm md:grid-cols-[2fr_1fr] md:p-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--hc-danger-bg)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--hc-danger)]">
              <AlertIcon /> Time-sensitive
            </span>
            <h2
              id="urgent-title"
              className="mt-4 scroll-m-20 text-3xl font-normal tracking-tight text-[var(--hc-foreground)] sm:text-4xl"
            >
              {urgentIntake.title}
            </h2>
            <p className="mt-4 text-base leading-6 text-[var(--hc-muted-foreground)]">
              {urgentIntake.description}
            </p>

            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {urgentIntake.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2 text-sm text-[var(--hc-foreground)]"
                >
                  <CheckIcon />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 self-stretch md:items-end md:justify-end">
            <a
              href={urgentIntake.cta.href}
              className="inline-flex h-12 items-center justify-center rounded-2xl bg-[var(--hc-danger)] px-6 text-base font-semibold text-white transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hc-danger)] focus-visible:ring-offset-2"
            >
              {urgentIntake.cta.label}
            </a>
            <a
              href={urgentIntake.secondaryCta.href}
              className="inline-flex h-12 items-center justify-center rounded-2xl border border-[var(--hc-border)] px-6 text-base font-semibold text-[var(--hc-foreground)] hover:bg-[var(--hc-muted)]"
            >
              {urgentIntake.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function AlertIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-3.5 w-3.5"
      aria-hidden
    >
      <path d="M12 9v4M12 17h.01" strokeLinecap="round" />
      <path d="M10.3 3.7 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--hc-success)]"
      aria-hidden
    >
      <path d="m5 12 4 4 10-10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
