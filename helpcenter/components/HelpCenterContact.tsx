import React from "react";
import { contactChannels } from "../data/content";
import { Icon } from "./Icon";

/**
 * Multi-channel contact section. Behavioral data showed users felt forced
 * into a single channel; this surfaces all four with explicit SLAs so they
 * can pick the right one for their question.
 */
export function HelpCenterContact() {
  return (
    <section
      id="contact"
      className="bg-[var(--hc-background)] py-16 md:py-24"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-[var(--hc-primary-700)]">
            Contact us
          </p>
          <h2
            id="contact-title"
            className="mt-3 scroll-m-20 text-3xl font-normal tracking-tight text-[var(--hc-foreground)] sm:text-4xl"
          >
            Still need help? Pick a channel.
          </h2>
          <p className="mt-4 text-base leading-6 text-[var(--hc-muted-foreground)]">
            Different questions have different best paths. Here's what to
            expect from each.
          </p>
        </header>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactChannels.map((c) => {
            const isRecommended = !!c.recommended;
            return (
              <li key={c.id}>
                <div
                  className={[
                    "relative flex h-full flex-col rounded-2xl border p-6 transition-colors",
                    isRecommended
                      ? "border-[var(--hc-primary)] bg-[var(--hc-primary-50)]"
                      : "border-[var(--hc-border)] bg-white",
                  ].join(" ")}
                >
                  {isRecommended ? (
                    <span className="absolute right-4 top-4 rounded-full bg-[var(--hc-primary)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                      Recommended
                    </span>
                  ) : null}
                  <span
                    className={[
                      "inline-flex h-12 w-12 items-center justify-center rounded-xl",
                      isRecommended
                        ? "bg-white text-[var(--hc-primary-700)]"
                        : "bg-[var(--hc-primary-50)] text-[var(--hc-primary-700)]",
                    ].join(" ")}
                  >
                    <Icon name={c.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-[var(--hc-foreground)]">
                    {c.title}
                  </h3>
                  <p className="mt-1 flex-1 text-sm leading-5 text-[var(--hc-muted-foreground)]">
                    {c.description}
                  </p>
                  <p className="mt-4 text-xs font-medium uppercase tracking-wider text-[var(--hc-muted-foreground)]">
                    {c.sla}
                  </p>
                  <a
                    href={c.cta.href}
                    className={[
                      "mt-4 inline-flex h-10 items-center justify-center rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                      isRecommended
                        ? "bg-[var(--hc-primary)] text-white hover:bg-[var(--hc-primary-700)] focus-visible:ring-[var(--hc-primary)]"
                        : "border border-[var(--hc-border)] bg-white text-[var(--hc-foreground)] hover:bg-[var(--hc-muted)] focus-visible:ring-[var(--hc-primary)]",
                    ].join(" ")}
                  >
                    {c.cta.label}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-[var(--hc-muted-foreground)]">
          Active customers: include your project ID for the fastest reply. You
          can find it in the URL of your project page.
        </p>
      </div>
    </section>
  );
}
