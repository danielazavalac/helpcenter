import React from "react";
import { categories } from "../data/content";
import { Icon } from "./Icon";

/**
 * Browse-by-topic grid. 8 categories drawn from the legacy IA, reorganized
 * so account/billing and international are first-class topics.
 *
 * 1-up mobile, 2-up md, 4-up lg.
 */
export function HelpCenterCategories() {
  return (
    <section
      id="categories"
      className="bg-[var(--hc-background)] py-16 md:py-24"
      aria-labelledby="categories-title"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-[var(--hc-primary-700)]">
            Browse topics
          </p>
          <h2
            id="categories-title"
            className="mt-3 scroll-m-20 text-3xl font-normal tracking-tight text-[var(--hc-foreground)] sm:text-4xl"
          >
            Find help by topic
          </h2>
          <p className="mt-4 text-base leading-6 text-[var(--hc-muted-foreground)]">
            Eight curated categories covering everything from filing rules to
            account access.
          </p>
        </header>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <li key={cat.id}>
              <a
                href={cat.href}
                className="hc-card-hover group flex h-full flex-col rounded-xl border border-[var(--hc-border)] bg-white p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hc-primary)] focus-visible:ring-offset-2"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--hc-primary-50)] text-[var(--hc-primary-700)]">
                  <Icon name={cat.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-[var(--hc-foreground)]">
                  {cat.title}
                </h3>
                <p className="mt-1 text-sm leading-5 text-[var(--hc-muted-foreground)]">
                  {cat.description}
                </p>
                <ul className="mt-4 space-y-1 text-sm text-[var(--hc-foreground)]">
                  {cat.topics.map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <span
                        aria-hidden
                        className="h-1 w-1 rounded-full bg-[var(--hc-muted-foreground)]"
                      />
                      {t}
                    </li>
                  ))}
                </ul>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--hc-primary-700)] group-hover:underline">
                  See all articles
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
