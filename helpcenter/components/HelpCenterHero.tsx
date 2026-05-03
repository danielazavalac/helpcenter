"use client";

import React, { useEffect, useState } from "react";
import { heroPrompts } from "../data/content";

/**
 * AI-driven hero. Single search input with rotating example prompts.
 * Mirrors the DS `bg-hero-gradient` (sky-50 → white) and the
 * H1/Lead typography from `src/components/design-system/ui/typography.tsx`.
 */
export function HelpCenterHero() {
  const [query, setQuery] = useState("");
  const [promptIdx, setPromptIdx] = useState(0);

  // Rotate example prompts every 2.5s when input is empty.
  useEffect(() => {
    if (query.length > 0) {
      return;
    }
    const id = window.setInterval(() => {
      setPromptIdx((i) => (i + 1) % heroPrompts.length);
    }, 2500);
    return () => window.clearInterval(id);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire to AI search backend. For now, no-op.
  };

  return (
    <section className="hc-hero-gradient">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-[var(--hc-primary-700)]">
            Help center
          </p>
          <h1 className="mt-4 scroll-m-20 text-4xl font-normal leading-tight tracking-tight text-[var(--hc-foreground)] sm:text-5xl">
            How can we help you today?
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-xl text-[var(--hc-muted-foreground)]">
            Ask a question in your own words. Our AI assistant will answer
            instantly — and connect you to a Pro if you need one.
          </p>

          <form
            onSubmit={handleSubmit}
            role="search"
            className="mx-auto mt-8 flex w-full max-w-2xl flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="hc-search" className="sr-only">
              Ask the help center
            </label>
            <div className="flex flex-1 items-center rounded-2xl border border-[var(--hc-border)] bg-white px-4 shadow-sm focus-within:border-[var(--hc-primary)] focus-within:ring-2 focus-within:ring-[var(--hc-primary-100)]">
              <SearchIcon />
              <input
                id="hc-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={heroPrompts[promptIdx]}
                className="ml-2 h-12 w-full bg-transparent text-base text-[var(--hc-foreground)] outline-none placeholder:text-[var(--hc-muted-foreground)]"
                aria-label="Ask a question"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-2xl bg-[var(--hc-primary)] px-6 text-base font-semibold text-white transition-colors hover:bg-[var(--hc-primary-700)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hc-primary)] focus-visible:ring-offset-2"
            >
              Ask
            </button>
          </form>

          <p className="mt-4 text-sm text-[var(--hc-muted-foreground)]">
            Try:{" "}
            <button
              type="button"
              onClick={() => setQuery(heroPrompts[promptIdx])}
              className="font-medium text-[var(--hc-primary-700)] underline-offset-4 hover:underline"
            >
              "{heroPrompts[promptIdx]}"
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      className="h-5 w-5 text-[var(--hc-muted-foreground)]"
      aria-hidden
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" strokeLinecap="round" />
    </svg>
  );
}
