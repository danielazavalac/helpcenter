import React from "react";
import "../styles/tokens.css";

import { HelpCenterNav } from "../components/HelpCenterNav";
import { HelpCenterHero } from "../components/HelpCenterHero";
import { HelpCenterTriage } from "../components/HelpCenterTriage";
import { HelpCenterTopQuestions } from "../components/HelpCenterTopQuestions";
import { HelpCenterCategories } from "../components/HelpCenterCategories";
import { HelpCenterSelfService } from "../components/HelpCenterSelfService";
import { HelpCenterPartnerSupport } from "../components/HelpCenterPartnerSupport";
import { HelpCenterUrgent } from "../components/HelpCenterUrgent";
import { HelpCenterContact } from "../components/HelpCenterContact";

/**
 * Help Center — main page.
 *
 * Section order is deliberate, derived from the behavioral analysis:
 *  1. Hero (AI search)         — universal entry point, answers ad-hoc questions.
 *  2. In-page Nav              — sticky anchor nav for the rest of the page.
 *  3. Triage                   — journey-stage routing (43% pre-purchase, etc.).
 *  4. Top Questions            — 8 highest-volume FAQs, accordion-style.
 *  5. Browse Topics            — 8 categories from the legacy IA, reorganized.
 *  6. Self-Service             — quick actions for the post-filing audience.
 *  7. Partner Support          — Collective / Heard / Rocket Tax routing (~18%).
 *  8. Urgent Help              — IRS / state notice intake (escalations, ~11.5%).
 *  9. Contact                  — multi-channel with explicit SLAs.
 */
export default function HelpCenterPage() {
  return (
    <main className="min-h-screen bg-[var(--hc-background)] text-[var(--hc-foreground)]">
      <HelpCenterHero />
      <HelpCenterNav />
      <HelpCenterTriage />
      <HelpCenterTopQuestions />
      <HelpCenterCategories />
      <HelpCenterSelfService />
      <HelpCenterPartnerSupport />
      <HelpCenterUrgent />
      <HelpCenterContact />
    </main>
  );
}
