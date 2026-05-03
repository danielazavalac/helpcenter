import React from "react";
import { partnerPrograms } from "../data/content";

/**
 * Partner programs section. Behavioral data shows ~18% of inbound questions
 * are routing problems for Collective / Heard / Rocket Tax members.
 * This section gives them a clear, dedicated path.
 */
export function HelpCenterPartnerSupport() {
  return (
    <section
      id="partners"
      className="bg-[var(--hc-background)] py-16 md:py-24"
      aria-labelledby="partners-title"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-[var(--hc-primary-700)]">
            Partner programs
          </p>
          <h2
            id="partners-title"
            className="mt-3 scroll-m-20 text-3xl font-normal tracking-tight text-[var(--hc-foreground)] sm:text-4xl"
          >
            Coming from a Taxfyle partner?
          </h2>
          <p className="mt-4 text-base leading-6 text-[var(--hc-muted-foreground)]">
            If you signed up through one of these partners, follow the link to
            make sure your project routes to the right team.
          </p>
        </header>

        <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {partnerPrograms.map((p) => (
            <li
              key={p.id}
              className="flex h-full flex-col rounded-2xl border border-[var(--hc-border)] bg-white p-6"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--hc-primary-50)] text-base font-bold text-[var(--hc-primary-700)]"
                >
                  {p.name.charAt(0)}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--hc-foreground)]">
                    {p.name}
                  </h3>
                  <p className="text-xs font-medium uppercase tracking-wider text-[var(--hc-muted-foreground)]">
                    {p.audience}
                  </p>
                </div>
              </div>
              <p className="mt-4 flex-1 text-sm leading-5 text-[var(--hc-muted-foreground)]">
                {p.description}
              </p>
              <a
                href={p.href}
                className="mt-5 inline-flex items-center justify-center rounded-full bg-[var(--hc-foreground)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--hc-primary-700)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hc-primary)] focus-visible:ring-offset-2"
              >
                Open {p.name} support
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
