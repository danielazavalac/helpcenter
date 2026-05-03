# Taxfyle Help Center — Prototype

AI-driven Help Center main page, built as a self-contained React + TypeScript + Tailwind CSS prototype that mirrors the Taxfyle Website Design System (`src/components/design-system/`). Light-theme only, mobile-first, modular components.

## Why this redesign

Built from three input sources:

1. **Behavioral analysis** of the Contact-us form (685 matched tickets, 9 topics, 7 lifecycle stages) — see Notion report "Contact-us form Results".
2. **Existing Taxfyle Help Center** (`helpcenter.taxfyle.com/get-support/taxfyle-clients`) — preserves the 7-category content tree (Tax Questions, FAQ, Managing Your Request, Technical, Services, How It Works, Policy & Procedures).
3. **Best-in-class patterns** from TurboTax, H&R Block, and TaxAct — AI-assisted search, journey-stage triage, top questions surfaced, multiple contact channels.

## Insight → Design mapping

| Behavioral insight | Design response |
|---|---|
| 19.4% of inquiries are "Do you handle my situation?" (top question) | **Top Questions** section answers it inline; AI hero search lets users ask in natural language. |
| 42.9% of users are **Pre-Purchase** (exploring fit) | **Hero AI search** + **Journey Triage** card "I'm Exploring" lead the page. |
| 19.3% are **Post-Filing** (refund / amend / copies) | **Self-Service** band with "Track refund / Amend return / Get copies / Reset password". |
| 18% (#2 ranked question) is partner-program referrals (Collective, Heard, Rocket Tax) | Dedicated **Partner Support** section routes Collective / Heard / Rocket Tax users to the right place. |
| 11.5% of contacts are **Escalation** (IRS notices, urgent issues) | High-contrast **Urgent Help** band with notice-intake CTA. |
| Repeat verbatim "I just want to talk to someone" + low chat satisfaction | **Contact** section exposes all channels (chat, email, phone, ticket) with response-time expectations. |
| 7-category legacy IA was flat and undifferentiated | New IA groups by **intent** (triage), then **topic** (categories), then **action** (self-service). |

## Information Architecture

```
/helpcenter
├── 1. Hero            — AI search + rotating example prompts
├── 2. In-page Nav     — sticky anchor nav (sections below)
├── 3. Triage          — 4 journey-stage cards
│      • Exploring     → pricing, fit, who Taxfyle is for
│      • Active project → status, messaging your Pro, deadlines
│      • After filing  → refund, amendment, copies
│      • Account & billing → invoices, refunds, account access
├── 4. Top Questions   — 8 most-asked questions (accordion)
├── 5. Browse Topics   — 8 categories (legacy IA, reorganized)
├── 6. Self-Service    — quick actions (Track / Amend / Copy / Reset)
├── 7. Partner Support — Collective, Heard, Rocket Tax routing
├── 8. Urgent Help     — IRS / state notice intake (danger styling)
└── 9. Contact         — chat, email, phone, ticket + SLA expectations
```

## Tech & DS parity

- **Framework**: React 18 + TypeScript (standalone — not yet wired into the Next.js app router).
- **Styling**: Tailwind utility classes + `helpcenter/styles/tokens.css` mirroring the DS values (`bg-hero-gradient`, primary blue scale, sky-50, danger red, radii).
- **Layout**: `max-w-[1320px]` container, `px-5 md:px-10` padding parity with DS web sections.
- **Typography**: H1 4xl→5xl, H2 3xl→4xl, P leading-6, TagLabel uppercase tracking-wider — matches `src/components/design-system/ui/typography.tsx`.
- **Components used as reference**: `website-customer-support-banner`, `website-support-cards`, `faq-section-1`, `accordion`, `card`, `button`, `input`.

## File structure

```
helpcenter/
├── README.md                      ← you are here
├── pages/
│   └── index.tsx                  ← main page assembling sections
├── components/
│   ├── HelpCenterNav.tsx          ← sticky in-page anchor nav
│   ├── HelpCenterHero.tsx         ← AI search + rotating prompts
│   ├── HelpCenterTriage.tsx       ← 4 journey-stage cards
│   ├── HelpCenterTopQuestions.tsx ← top 8 FAQs (accordion)
│   ├── HelpCenterCategories.tsx   ← 8-topic browse grid
│   ├── HelpCenterSelfService.tsx  ← 4 quick actions
│   ├── HelpCenterPartnerSupport.tsx
│   ├── HelpCenterUrgent.tsx
│   └── HelpCenterContact.tsx
├── data/
│   └── content.ts                 ← all copy + IA in one place
├── styles/
│   └── tokens.css                 ← scoped DS tokens
└── assets/                        ← (optional local imagery)
```

## Accessibility & responsiveness

- Mobile-first: every section stacks at `<sm`, two-up at `md`, three/four-up at `lg`.
- Sticky in-page nav collapses to a horizontal scroll bar on mobile.
- Focus rings use `focus-visible:ring-2 ring-blue-600` parity with DS.
- All accordions are keyboard-operable; cards expose `aria-label` where the visible text is partial.
- Color contrast: foreground `#0a0a0a` on `#ffffff` (21:1), primary `#2563eb` on white (8.6:1).

## Out of scope (intentionally)

- Actual AI search backend wiring — the input is presentational with example prompts.
- Article / detail pages — only the index page is built per the brief.
- Analytics events — TODO hooks left as comments where relevant.
- i18n — copy is English-only.
