import React from "react";
import { selfServiceActions } from "../data/content";
import { Icon } from "./Icon";

/**
 * 4 self-service quick actions. Maps to the highest-volume Post-Filing
 * inquiries (refund tracking, amendments, document retrieval, password reset).
 */
export function HelpCenterSelfService() {
  return (
    <section
      id="self-service"
      className="bg-[var(--hc-muted)] py-16 md:py-24"
      aria-labelledby="self-service-title"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-[var(--hc-primary-700)]">
            Self-service
          </p>
          <h2
            id="self-service-title"
            className="mt-3 scroll-m-20 text-3xl font-normal tracking-tight text-[var(--hc-foreground)] sm:text-4xl"
          >
            Get it done in one click
          </h2>
          <p className="mt-4 text-base leading-6 text-[var(--hc-muted-foreground)]">
            The four most common after-filing tasks — no waiting on support.
          </p>
        </header>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {selfServiceActions.map((action) => (
            <li key={action.id}>
              <a
                href={action.cta.href}
                className="hc-card-hover flex h-full flex-col items-start gap-4 rounded-2xl border border-[var(--hc-border)] bg-white p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hc-primary)] focus-visible:ring-offset-2"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--hc-primary-50)] text-[var(--hc-primary-700)]">
                  <Icon name={action.icon} className="h-6 w-6" />
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-[var(--hc-foreground)]">
                    {action.title}
                  </h3>
                  <p className="mt-1 text-sm leading-5 text-[var(--hc-muted-foreground)]">
                    {action.description}
                  </p>
                </div>
                <span className="inline-flex items-center justify-center rounded-full border border-[var(--hc-primary)] px-4 py-1.5 text-sm font-semibold text-[var(--hc-primary-700)] hover:bg-[var(--hc-primary-50)]">
                  {action.cta.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
