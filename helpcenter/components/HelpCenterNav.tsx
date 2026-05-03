import React from "react";
import { navSections } from "../data/content";

/**
 * Sticky in-page anchor nav. Mirrors the DS sticky-section pattern.
 * Mobile: horizontal-scroll pill row. Desktop: centered pill row.
 */
export function HelpCenterNav() {
  return (
    <nav
      aria-label="Help center sections"
      className="sticky top-0 z-30 border-b border-[var(--hc-border)] bg-white/80 backdrop-blur"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <ul className="-mx-2 flex gap-1 overflow-x-auto py-3 md:justify-center">
          {navSections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium text-[var(--hc-foreground)] transition-colors hover:bg-[var(--hc-primary-50)] hover:text-[var(--hc-primary-700)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hc-primary)]"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
