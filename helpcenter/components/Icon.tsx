import React from "react";
import type { IconName } from "../data/content";

/**
 * Lightweight icon component for the standalone prototype.
 *
 * In production this would be replaced with `<TaxfyleIcon name={...} />`
 * from `src/components/design-system/taxfyle-icons`. We use inline SVGs
 * here so the prototype renders without the DS asset CDN.
 */

type IconProps = {
  name: IconName;
  className?: string;
  "aria-hidden"?: boolean;
};

const paths: Record<IconName, React.ReactNode> = {
  "1099-prep": (
    <>
      <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h6" />
    </>
  ),
  "billing-document": (
    <>
      <path d="M6 3h9l4 4v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M9 13h6M9 17h4M9 9h2" />
    </>
  ),
  buoy: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" />
      <path d="M5.6 5.6 9 9M15 15l3.4 3.4M5.6 18.4 9 15M15 9l3.4-3.4" />
    </>
  ),
  calculator: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01" />
    </>
  ),
  "cash-in-hand": (
    <>
      <path d="M3 14a4 4 0 0 1 4-4h6l4 4-4 4H7a4 4 0 0 1-4-4Z" />
      <circle cx="13" cy="6" r="3" />
    </>
  ),
  "chat-bubbles": (
    <>
      <path d="M5 5h11a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-3l-4 3v-3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z" />
    </>
  ),
  docs: (
    <>
      <path d="M8 3h8l4 4v12a2 2 0 0 1-2 2h-7" />
      <path d="M5 7h7v14H5a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  "open-book": (
    <>
      <path d="M3 5h7a3 3 0 0 1 3 3v12a3 3 0 0 0-3-3H3V5Z" />
      <path d="M21 5h-7a3 3 0 0 0-3 3v12a3 3 0 0 1 3-3h7V5Z" />
    </>
  ),
  "person-using-laptop": (
    <>
      <circle cx="12" cy="7" r="3" />
      <path d="M5 19a7 7 0 0 1 14 0" />
      <path d="M3 21h18" />
    </>
  ),
  "person-with-checkmarks": (
    <>
      <circle cx="9" cy="7" r="3" />
      <path d="M3 19a6 6 0 0 1 12 0" />
      <path d="m16 9 2 2 4-4" />
    </>
  ),
  rocket: (
    <>
      <path d="M14 4c4 0 6 2 6 6 0 5-6 10-6 10s-6-5-6-10c0-4 2-6 6-6Z" />
      <circle cx="14" cy="10" r="2" />
      <path d="m8 16-3 3M5 14l-2 2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  "single-user": (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  suitcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    </>
  ),
  timer: (
    <>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l3 2M9 3h6" />
    </>
  ),
  "two-people": (
    <>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M3 20a6 6 0 0 1 12 0M14 20a5 5 0 0 1 8 0" />
    </>
  ),
  "us-flag": (
    <>
      <path d="M4 4v17M4 4h16v12H4" />
      <path d="M4 8h16M4 12h16" />
    </>
  ),
};

export function Icon({ name, className = "h-6 w-6", ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={rest["aria-hidden"] ?? true}
    >
      {paths[name]}
    </svg>
  );
}
