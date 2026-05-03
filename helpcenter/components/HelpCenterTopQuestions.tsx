"use client";

import React, { useState } from "react";
import { topQuestions } from "../data/content";

/**
 * Top 8 most-asked questions surfaced as a controlled accordion.
 * Mirrors the DS `accordion` + `faq-section-1` pattern.
 */
export function HelpCenterTopQuestions() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="top-questions"
      className="bg-[var(--hc-muted)] py-16 md:py-24"
      aria-labelledby="top-questions-title"
    >
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 md:px-10 lg:grid-cols-[1fr_2fr]">
        <header>
          <p className="text-sm font-medium uppercase tracking-wider text-[var(--hc-primary-700)]">
            Top questions
          </p>
          <h2
            id="top-questions-title"
            className="mt-3 scroll-m-20 text-3xl font-normal tracking-tight text-[var(--hc-foreground)] sm:text-4xl"
          >
            What people ask most
          </h2>
          <p className="mt-4 text-base leading-6 text-[var(--hc-muted-foreground)]">
            Pulled from the top inquiries our support team handled. If you
            can't find your answer, the AI assistant or a human Pro can help.
          </p>
        </header>

        <ul className="divide-y divide-[var(--hc-border)] rounded-2xl border border-[var(--hc-border)] bg-white">
          {topQuestions.map((item, idx) => {
            const isOpen = openIdx === idx;
            const id = `q-${idx}`;
            return (
              <li key={id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-panel`}
                  id={`${id}-trigger`}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-start justify-between gap-6 px-6 py-5 text-left text-base font-semibold text-[var(--hc-foreground)] hover:bg-[var(--hc-primary-50)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hc-primary)] focus-visible:ring-inset"
                >
                  <span>{item.q}</span>
                  <ChevronIcon open={isOpen} />
                </button>
                {isOpen ? (
                  <div
                    id={`${id}-panel`}
                    role="region"
                    aria-labelledby={`${id}-trigger`}
                    className="px-6 pb-6 text-base leading-6 text-[var(--hc-muted-foreground)]"
                  >
                    {item.a}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={`h-5 w-5 shrink-0 text-[var(--hc-muted-foreground)] transition-transform ${
        open ? "rotate-180" : ""
      }`}
      aria-hidden
    >
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
