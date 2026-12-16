/**
 * Everything on /services, plus the option lists the quote form is built from.
 * Edit here; nothing else on the site hard-codes a price, a package name or a
 * budget band.
 *
 * Prices are regional: visitors in Pakistan see PKR, everyone else USD (how
 * the region is decided: src/lib/region.ts). International projects carry
 * transfer and platform fees, currency conversion and calls across time
 * zones, so their prices are set to cover that.
 *
 * Anything left as TODO_PRICE renders as the literal "TODO_PRICE" in
 * `next dev` (so it's impossible to miss) and as "Quote on request" in a build
 * (so it can never ship). Replace it with a whole number in that region's
 * currency.
 *
 * Lines marked DRAFT are the prices: set to market rate, still yours to confirm.
 */

export const TODO_PRICE = "TODO_PRICE";

export type Region = "pk" | "intl";

/** How each region's prices are written. */
export const regions: Record<Region, { label: string; currency: string; locale: string }> = {
  pk: { label: "Pakistan", currency: "PKR", locale: "en-PK" },
  intl: { label: "International", currency: "USD", locale: "en-US" },
};

/** International first: it's what renders without JavaScript. */
export const regionList: Region[] = ["intl", "pk"];

/** A whole number per region, in that region's currency, or TODO_PRICE. */
export type RegionalPrice = Record<Region, number | typeof TODO_PRICE>;

export type PackageId =
  | "immersive-landing"
  | "brand-experience"
  | "interactive-3d"
  | "social-content"
  | "brand-design"
  | "creative-strategy"
  | "web-app"
  | "business-software"
  | "api-backend";

export interface Package {
  id: PackageId;
  name: string;
  /** One line: what the client walks away with. */
  outcome: string;
  includes: string[];
  timeline: string;
  startingFrom: RegionalPrice;
  /** Gets the accent treatment. At most one. */
  highlighted?: boolean;
  /** Printed after the price, e.g. "/ month" for a retainer. */
  priceSuffix?: string;
}

export const packages: Package[] = [
  {
    id: "immersive-landing",
    name: "Immersive Landing Page",
    outcome: "One page that makes people stop scrolling — built to launch a product, offer or campaign.",
    includes: [
      "Concept, art direction and copy structure",
      "One long-form page with scroll-driven motion",
      "Responsive build, tuned for mobile and in-app browsers",
      "Analytics and a lead or waitlist form wired in",
      "One round of revisions per milestone",
    ],
    timeline: "2–3 weeks",
    startingFrom: { pk: 150_000, intl: 2_500 }, // DRAFT — market rate, Oct 2026
  },
  {
    id: "brand-experience",
    name: "Brand Website / Experience",
    outcome: "A multi-page site with a point of view, that your team can update without me.",
    includes: [
      "Discovery, sitemap and art direction",
      "Up to 6 custom-designed pages",
      "Page transitions and interaction design",
      "CMS for the content your team edits",
      "SEO, analytics and performance pass",
      "Handover walkthrough and docs",
    ],
    timeline: "4–6 weeks",
    startingFrom: { pk: 400_000, intl: 6_000 }, // DRAFT — market rate, Oct 2026
    highlighted: true,
  },
  {
    id: "interactive-3d",
    name: "Interactive 3D / Product Showcase",
    outcome: "Your product in real-time 3D — explorable, configurable and fast on a phone.",
    includes: [
      "3D scene built from your models or CAD (or modelled from reference)",
      "Real-time WebGL with interaction and camera choreography",
      "Optional configurator: colours, materials, variants",
      "Mobile performance budget and fallbacks",
      "Embeddable in an existing site or standalone",
    ],
    timeline: "4–8 weeks",
    startingFrom: { pk: 550_000, intl: 8_000 }, // DRAFT — market rate, Oct 2026
  },
];

/**
 * /services/creative: the work that isn't a website. Social posts, brand
 * design and creative strategy, sold on their own or next to a site.
 */
export const creativePackages: Package[] = [
  {
    id: "social-content",
    name: "Social Media Content",
    outcome: "A month of posts that look like one brand made them: planned, designed, written and ready to schedule.",
    includes: [
      "A content calendar, planned with you at the start of each month",
      "12 designed posts and carousels",
      "4 reels or motion posts, cut for Instagram, TikTok and LinkedIn",
      "Captions written in your brand's voice",
      "Templates your team can reuse between months",
    ],
    timeline: "Monthly",
    startingFrom: { pk: 80_000, intl: 1_200 }, // DRAFT — market rate, Dec 2026
    priceSuffix: "/ month",
  },
  {
    id: "brand-design",
    name: "Brand & Design",
    outcome: "An identity you can hand to anyone, a printer, a developer or an agency, and get the same brand back.",
    includes: [
      "Logo, colour, type and the rules for using them",
      "A short brand guide, as a PDF and a shareable page",
      "Social templates, decks and business stationery",
      "Packaging, print and signage files on request",
      "Every source file, yours to keep",
    ],
    timeline: "2–4 weeks",
    startingFrom: { pk: 120_000, intl: 1_800 }, // DRAFT — market rate, Dec 2026
    highlighted: true,
  },
  {
    id: "creative-strategy",
    name: "Creative Strategy",
    outcome: "A written plan for what to say, where, and what it should look like, before anyone spends on making it.",
    includes: [
      "An audit of your current channels, site and competitors",
      "Positioning and the few messages worth repeating",
      "Content pillars and a posting rhythm you can keep up",
      "Campaign or launch concepts with references",
      "A one-hour walkthrough with your team",
    ],
    timeline: "1–2 weeks",
    startingFrom: { pk: 60_000, intl: 900 }, // DRAFT — market rate, Dec 2026
  },
];

/**
 * /services/software: full-stack and backend work. No prices on purpose:
 * software scope varies too much for a "from" number to mean anything, so
 * each is scoped on a call and fixed per milestone, like the custom quote.
 */
export const softwareServices: Omit<Package, "startingFrom">[] = [
  {
    id: "web-app",
    name: "Web Apps & SaaS",
    outcome: "A product your customers log into: accounts, roles, dashboards, payments and the admin side behind it.",
    includes: [
      "Product scoping and a clickable first version early",
      "Auth, roles and per-customer data isolation",
      "Web first, with a React Native app when you need one",
      "Deployed, monitored and handed over with docs",
    ],
    timeline: "6–12 weeks",
  },
  {
    id: "business-software",
    name: "In-house Business Software",
    outcome: "The internal tool that replaces the spreadsheet, the WhatsApp group and the copy-pasting between them.",
    includes: [
      "Admin panels, dashboards and approval flows",
      "Inventory, bookings, CRM or reporting, built around how you work",
      "Imports from the spreadsheets you already have",
      "Automation and AI features where they save real hours",
    ],
    timeline: "4–10 weeks",
    highlighted: true,
  },
  {
    id: "api-backend",
    name: "APIs, Backends & Databases",
    outcome: "The part under the app: an API other systems can rely on, and a database that stays fast as it grows.",
    includes: [
      "REST and GraphQL APIs, documented",
      "Integrations with payment, ERP, CRM and messaging systems",
      "Database design, migrations and query tuning",
      "Services in Python, Go, Rust, Laravel or Node, whichever fits",
    ],
    timeline: "2–8 weeks",
  },
];

/** The fourth card. No price by design — it's the "doesn't fit a box" path. */
export const customQuote = {
  id: "custom" as const,
  name: "Custom quote",
  outcome:
    "Something that doesn't fit a package — an AI feature, an installation, or a mix.",
  includes: [
    "Scoped after a discovery call",
    "Fixed price per milestone, agreed up front",
    "Full-stack and AI work included in the range",
  ],
};

/** "Something else" is the catch-all at the bottom of the quote form's select. */
export const projectTypes: readonly { value: string; label: string; group: string }[] = [
  ...packages.map((pkg) => ({ value: pkg.id, label: pkg.name, group: "Websites" })),
  ...softwareServices.map((pkg) => ({ value: pkg.id, label: pkg.name, group: "Software" })),
  ...creativePackages.map((pkg) => ({ value: pkg.id, label: pkg.name, group: "Creative" })),
  { value: customQuote.id, label: "Custom project", group: "Other" },
  { value: "other", label: "Something else", group: "Other" },
];

export type ProjectType = (typeof projectTypes)[number]["value"];

// Each region's bands bracket that region's real prices once
// they're in. The labels carry the currency because they're also what the
// lead notification and the inbox show. `value` is what's stored with the
// lead: the international values predate regional pricing, so they stay as
// they are and older leads still label correctly.
const unsure = { value: "unsure", label: "Not sure yet" } as const;

export const budgetRangesByRegion = {
  intl: [
    { value: "under-2k", label: "Under USD 2,000" },
    { value: "2k-5k", label: "USD 2,000 – 5,000" },
    { value: "5k-10k", label: "USD 5,000 – 10,000" },
    { value: "10k-plus", label: "USD 10,000+" },
    unsure,
  ],
  pk: [
    { value: "pk-under-150k", label: "Under PKR 150,000" },
    { value: "pk-150k-400k", label: "PKR 150,000 – 400,000" },
    { value: "pk-400k-1m", label: "PKR 400,000 – 1,000,000" },
    { value: "pk-1m-plus", label: "PKR 1,000,000+" },
    unsure,
  ],
} as const satisfies Record<Region, readonly { value: string; label: string }[]>;

/** Every band from both regions — what the server validates and labels against. */
export const budgetRanges = [
  ...budgetRangesByRegion.intl,
  ...budgetRangesByRegion.pk.filter((range) => range.value !== "unsure"),
];

export const timelines = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-month", label: "Within a month" },
  { value: "1-3-months", label: "1–3 months" },
  { value: "flexible", label: "Flexible" },
] as const;

export const referralSources = [
  { value: "instagram", label: "Instagram" },
  { value: "x", label: "X" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "search", label: "Google / search" },
  { value: "referral", label: "Someone referred me" },
  { value: "other", label: "Somewhere else" },
] as const;

/** "How a project works" on /services. */
export const processSteps = [
  {
    title: "Discovery call",
    description:
      "30 minutes on what you're launching, who it's for and what success looks like. No prep needed.",
  },
  {
    title: "Concept and scope",
    description:
      "A short written proposal: the idea, references, what's in and out, milestones and a fixed price.",
  },
  {
    title: "Build in milestones",
    description:
      "Work ships to a private preview link as it's built. You review each milestone before the next starts.",
  },
  {
    title: "Launch and handover",
    description:
      "I deploy, check it on real devices, and hand over the code, accounts and a walkthrough. Two weeks of fixes included.",
  },
];

export const faqs = [
  {
    question: "What does “starting from” include?",
    answer:
      "Everything listed on the card. The final price depends on scope — more pages, a 3D model to build from scratch, or a CMS — and is fixed in the proposal before any work starts.",
  },
  {
    question: "How do payments work?",
    answer:
      "A deposit to book the slot, then the balance split across milestones. Every amount is in the proposal up front.",
  },
  {
    question: "Do you work with clients outside Pakistan?",
    answer:
      "Yes — most projects are remote, priced in USD. Calls are scheduled around your timezone.",
  },
  {
    question: "Will it be fast on mobile?",
    answer:
      "That's part of the build, not an extra. Motion and 3D are budgeted for mid-range phones and in-app browsers, with lighter fallbacks where a device can't keep up.",
  },
  {
    question: "Who owns the code?",
    answer: "You do, once the final invoice is paid — repository, hosting and all.",
  },
  {
    question: "Why are prices different in Pakistan?",
    answer:
      "Projects outside Pakistan carry costs local ones don't: international transfer and payment-platform fees, currency conversion, and calls across time zones. International prices are set to cover those, so the work itself costs the same. The price list follows where you are; the switch on this page shows the other one.",
  },
];

/**
 * A price for display, in the given region's currency. `null` means "don't
 * show a number" — the caller renders "Quote on request" instead.
 */
export function formatPrice(price: number | typeof TODO_PRICE, region: Region): string | null {
  if (price === TODO_PRICE) {
    return process.env.NODE_ENV === "production" ? null : TODO_PRICE;
  }
  const { currency, locale } = regions[region];
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}
