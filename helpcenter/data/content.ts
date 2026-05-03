/**
 * Central content + IA for the Help Center prototype.
 * All copy, links, and section data live here so components stay presentational.
 *
 * Source signals (see /helpcenter/README.md):
 *  - Notion: "Contact-us form Results" — 685 tickets, 9 topics, 7 lifecycle stages.
 *  - helpcenter.taxfyle.com/get-support/taxfyle-clients (legacy IA).
 *  - TurboTax / H&R Block / TaxAct help-center patterns.
 */

export type IconName =
  | "1099-prep"
  | "billing-document"
  | "buoy"
  | "calculator"
  | "cash-in-hand"
  | "chat-bubbles"
  | "docs"
  | "globe"
  | "lock"
  | "open-book"
  | "person-using-laptop"
  | "person-with-checkmarks"
  | "rocket"
  | "shield"
  | "single-user"
  | "suitcase"
  | "timer"
  | "two-people"
  | "us-flag";

/** In-page anchor nav. Order matches the page assembly. */
export const navSections = [
  { id: "triage", label: "Where to start" },
  { id: "top-questions", label: "Top questions" },
  { id: "categories", label: "Browse topics" },
  { id: "self-service", label: "Self-service" },
  { id: "partners", label: "Partner programs" },
  { id: "urgent", label: "Urgent help" },
  { id: "contact", label: "Contact us" },
] as const;

/** Hero rotating example prompts — drawn from the top behavioral themes. */
export const heroPrompts: string[] = [
  "Do you handle multi-state returns?",
  "I'm self-employed with 1099 income — can Taxfyle help?",
  "How long does filing take after I upload documents?",
  "I got an IRS notice. What should I do?",
  "Can I amend a return I already filed?",
  "How do I download a copy of last year's return?",
];

/** 4 journey-stage triage cards. Maps to behavioral lifecycle stages. */
export const triageCards: Array<{
  id: string;
  stage: string;
  share: string;
  title: string;
  description: string;
  icon: IconName;
  cta: { label: string; href: string };
}> = [
  {
    id: "exploring",
    stage: "Pre-Purchase",
    share: "43% of questions",
    title: "I'm exploring Taxfyle",
    description:
      "See if we handle your situation, what it costs, and how long filing usually takes.",
    icon: "person-using-laptop",
    cta: { label: "Is Taxfyle right for me?", href: "#categories" },
  },
  {
    id: "active",
    stage: "Active Service",
    share: "16% of questions",
    title: "I have an active project",
    description:
      "Track status, message your Pro, upload documents, or check deadlines.",
    icon: "timer",
    cta: { label: "Manage my project", href: "#self-service" },
  },
  {
    id: "post-filing",
    stage: "Post-Filing",
    share: "19% of questions",
    title: "I already filed",
    description:
      "Get a copy of your return, check refund status, or request an amendment.",
    icon: "docs",
    cta: { label: "After-filing tools", href: "#self-service" },
  },
  {
    id: "account",
    stage: "Account & Billing",
    share: "13% of questions",
    title: "Account & billing",
    description:
      "Invoices, refunds, password resets, and account access issues.",
    icon: "billing-document",
    cta: { label: "Account help", href: "#categories" },
  },
];

/** Top 8 most-asked questions (accordion). */
export const topQuestions: Array<{ q: string; a: string }> = [
  {
    q: "Does Taxfyle handle my situation?",
    a: "Yes — Taxfyle Pros handle individual (1040), self-employed (Schedule C / 1099), small-business (1120, 1120-S, 1065), and multi-state returns. Tell our AI assistant what's on your return and it'll confirm fit and pricing in under a minute.",
  },
  {
    q: "How much does it cost?",
    a: "Pricing is transparent and based on the forms your return needs. You'll see your exact quote before you pay — no surprise fees. Most individual returns start at $192; complex business returns are quoted up front.",
  },
  {
    q: "How long does filing take?",
    a: "Most returns are completed within 3–5 business days from the moment your documents are uploaded. Simpler returns can be done in 24–48 hours. Your Pro will give you a personal timeline once they review your file.",
  },
  {
    q: "How do I message my tax Pro?",
    a: "Use the in-app messenger inside your Project. All communication is logged there so you and your Pro stay in sync. You'll get email notifications when your Pro responds.",
  },
  {
    q: "Can I amend a return I already filed?",
    a: "Yes. Open the project for the year you want to amend and request an amendment from the project menu. A Pro will review the change and file Form 1040-X (or the equivalent business form) on your behalf.",
  },
  {
    q: "How do I get a copy of my return?",
    a: "Go to your past Projects. Every completed return is stored in the project's Files tab as a signed PDF. You can download it any time — useful for mortgage applications and FAFSA.",
  },
  {
    q: "I got an IRS notice — can Taxfyle help?",
    a: "Yes. Use the Urgent Help section below to upload your notice. A Pro will review it, explain what's required, and respond on your behalf if you'd like representation.",
  },
  {
    q: "Are you connected with Collective, Heard, or Rocket Tax?",
    a: "Yes — those are partner programs powered by Taxfyle. If you're a member, see Partner Support below for the right intake link so your project routes correctly.",
  },
];

/** 8 browse categories — reorganized from the legacy 7. */
export const categories: Array<{
  id: string;
  title: string;
  description: string;
  icon: IconName;
  href: string;
  topics: string[];
}> = [
  {
    id: "tax-questions",
    title: "Tax questions",
    description: "Forms, deductions, life events, and tax rules.",
    icon: "calculator",
    href: "#",
    topics: ["Filing requirements", "Deductions & credits", "Life events"],
  },
  {
    id: "managing-request",
    title: "Managing your project",
    description: "Status, messaging, document upload, and deadlines.",
    icon: "person-with-checkmarks",
    href: "#",
    topics: ["Project status", "Messaging your Pro", "Documents"],
  },
  {
    id: "services",
    title: "Services & pricing",
    description: "Individual, business, multi-state, and quarterly filing.",
    icon: "suitcase",
    href: "#",
    topics: ["Individual (1040)", "Self-employed", "Business returns"],
  },
  {
    id: "how-it-works",
    title: "How Taxfyle works",
    description: "From sign-up to e-file — the full Taxfyle workflow.",
    icon: "rocket",
    href: "#",
    topics: ["Getting started", "Working with a Pro", "Reviewing & e-filing"],
  },
  {
    id: "account",
    title: "Account & billing",
    description: "Login, password, invoices, and refunds.",
    icon: "lock",
    href: "#",
    topics: ["Account access", "Invoices", "Refunds"],
  },
  {
    id: "technical",
    title: "Technical issues",
    description: "App, document upload, and notification problems.",
    icon: "person-using-laptop",
    href: "#",
    topics: ["App not loading", "Upload failures", "Email issues"],
  },
  {
    id: "policy",
    title: "Policy & procedures",
    description: "Privacy, security, refund policy, and compliance.",
    icon: "shield",
    href: "#",
    topics: ["Privacy", "Security", "Refund policy"],
  },
  {
    id: "international",
    title: "Multi-state & international",
    description: "Multi-state filers, expats, and non-resident situations.",
    icon: "globe",
    href: "#",
    topics: ["Multi-state", "Expats", "Non-residents"],
  },
];

/** 4 self-service quick actions. Each points to an existing flow. */
export const selfServiceActions: Array<{
  id: string;
  title: string;
  description: string;
  icon: IconName;
  cta: { label: string; href: string };
}> = [
  {
    id: "track-refund",
    title: "Track my refund",
    description: "Check IRS / state refund status without leaving Taxfyle.",
    icon: "cash-in-hand",
    cta: { label: "Track refund", href: "#" },
  },
  {
    id: "amend",
    title: "Amend a return",
    description: "Request an amendment to a return you already filed.",
    icon: "docs",
    cta: { label: "Start amendment", href: "#" },
  },
  {
    id: "copy",
    title: "Get a copy of my return",
    description: "Download signed PDFs of any past filing.",
    icon: "open-book",
    cta: { label: "Open my files", href: "#" },
  },
  {
    id: "reset",
    title: "Reset my password",
    description: "Locked out? Reset your account password in seconds.",
    icon: "lock",
    cta: { label: "Reset password", href: "#" },
  },
];

/** Partner programs — top-2 behavioral theme (~18% of inquiries). */
export const partnerPrograms: Array<{
  id: string;
  name: string;
  audience: string;
  href: string;
  description: string;
}> = [
  {
    id: "collective",
    name: "Collective",
    audience: "S-Corp owners (1120-S)",
    href: "#",
    description:
      "Collective members file business and personal returns through a dedicated Taxfyle workflow.",
  },
  {
    id: "heard",
    name: "Heard",
    audience: "Therapists & private practices",
    href: "#",
    description:
      "Heard pairs bookkeeping with Taxfyle filing for licensed mental-health professionals.",
  },
  {
    id: "rocket-tax",
    name: "Rocket Tax",
    audience: "Rocket Money members",
    href: "#",
    description:
      "Rocket Tax users get individual filing handled by a Taxfyle Pro at member pricing.",
  },
];

/** Urgent intake — IRS / state notices. Mapped to 11.5% Escalation. */
export const urgentIntake = {
  title: "Got an IRS or state notice?",
  description:
    "Don't ignore it — most notices have a 30-day reply window. Upload it here and a Pro will respond within one business day.",
  bullets: [
    "Audit letters (CP2000, Letter 525)",
    "Balance-due notices (CP14, CP501)",
    "State income / sales-tax letters",
    "Identity-verification requests (5071C)",
  ],
  cta: { label: "Upload my notice", href: "#" },
  secondaryCta: { label: "What do these notices mean?", href: "#" },
};

/** Multi-channel contact methods with SLA expectations. */
export const contactChannels: Array<{
  id: string;
  title: string;
  description: string;
  sla: string;
  icon: IconName;
  cta: { label: string; href: string };
  recommended?: boolean;
}> = [
  {
    id: "ai",
    title: "Ask the AI assistant",
    description: "Instant answers to most questions — 24/7.",
    sla: "Replies instantly",
    icon: "chat-bubbles",
    cta: { label: "Open AI chat", href: "#" },
    recommended: true,
  },
  {
    id: "ticket",
    title: "Submit a ticket",
    description: "Best for account, billing, or detailed project questions.",
    sla: "Reply within 1 business day",
    icon: "buoy",
    cta: { label: "Submit a ticket", href: "#" },
  },
  {
    id: "email",
    title: "Email support",
    description: "Send a message to support@taxfyle.com any time.",
    sla: "Reply within 1 business day",
    icon: "billing-document",
    cta: { label: "Email us", href: "mailto:support@taxfyle.com" },
  },
  {
    id: "phone",
    title: "Phone support",
    description: "For active customers with time-sensitive issues.",
    sla: "Mon–Fri, 9am–6pm ET",
    icon: "single-user",
    cta: { label: "Request a callback", href: "#" },
  },
];
