/**
 * The copy for /services/software and /services/creative that isn't a package:
 * the stack rows and each page's FAQ. Packages and prices stay in pricing.ts.
 *
 * The stack rows are the text a search engine reads for "python developer",
 * "laravel developer" and the rest, so each says what gets built with it, and
 * links to the work that proves it where there is some. A row without a
 * `proof` is a language I work in without a public case study yet: don't
 * invent one.
 */

export interface StackRow {
  /** The heading, as people search for it. */
  name: string;
  body: string;
  proof?: { label: string; href: string };
}

export const softwareStack: StackRow[] = [
  {
    name: "Python",
    body: "APIs in FastAPI, data pipelines, scrapers, and the backends behind AI features: retrieval, embeddings, transcription and the jobs that run them.",
    proof: { label: "KnowledgeOS: FastAPI, SQLAlchemy and pgvector", href: "/work/ai-knowledge-assistant" },
  },
  {
    name: "Go",
    body: "Small, fast services for the real-time parts of a system: streaming, queues, websockets and anything that has to handle a lot of connections at once.",
    proof: { label: "AI Meeting Intelligence: services in Go and Python", href: "/work/ai-meeting-intelligence" },
  },
  {
    name: "Rust",
    body: "For the hot path: a worker, a parser or a service where speed and memory matter more than anything else, sitting beside the rest of your stack.",
  },
  {
    name: "Laravel & PHP",
    body: "Business apps, admin panels and APIs on Laravel, and taking over the PHP system you already run: tidying it up, upgrading it and adding to it without a rewrite.",
  },
  {
    name: "Node.js & TypeScript",
    body: "Next.js apps and Node APIs, typed from the database to the browser, so a change in one place shows up as an error in every place it breaks.",
    proof: { label: "Moementum: Next.js, Supabase and Postgres, in daily use", href: "/work/moementum-fit" },
  },
  {
    name: "C# & .NET",
    body: "ASP.NET Core APIs and services, and working inside the .NET systems larger organisations already run on.",
  },
  {
    name: "Databases",
    body: "PostgreSQL, SQL Server, MongoDB and Supabase: schema design, migrations, row-level security, indexes and the slow query that's holding the whole app up.",
    proof: { label: "How the Moementum upgrade made it faster", href: "/blog/moementum-to-gymlink" },
  },
  {
    name: "Mobile",
    body: "React Native and Expo apps that share their types and logic with the web app, so the two can't drift apart.",
  },
];

export const softwareFaqs = [
  {
    question: "Can you take over software someone else built?",
    answer:
      "Yes. The first step is a review of the codebase: what's there, what's fragile and what it would cost to keep, fix or replace. You get that in writing before anything else is agreed.",
  },
  {
    question: "Can you work with our in-house team?",
    answer:
      "Yes. I can own a piece of the system end to end, or work in your repository, your tickets and your review process alongside your developers.",
  },
  {
    question: "Which language should we build in?",
    answer:
      "Usually the one your team can maintain after I'm gone. If there's no team yet, I'll recommend one in the proposal and say why. The language matters less than the database design and the tests.",
  },
  {
    question: "Why is there no price on these?",
    answer:
      "Software scope varies too much for a 'from' number to mean anything. Every project is scoped on a call, then priced per milestone in writing before work starts, so you still know the full cost up front.",
  },
  {
    question: "Who owns the code?",
    answer: "You do, once the final invoice is paid: the repository, the database, the hosting accounts and the docs.",
  },
];

export const creativeFaqs = [
  {
    question: "Do I need a website from you to get this?",
    answer:
      "No. Each package stands on its own. If you do want both, the posts, the brand and the site come from the same person, so they match without anyone having to make them.",
  },
  {
    question: "What do you need from us to start?",
    answer:
      "Whatever brand material you already have, photos or access to the product, and one person who can say yes. A 30-minute call covers the rest.",
  },
  {
    question: "Who owns the designs?",
    answer: "You do, once the invoice is paid: every source file, not just the exports.",
  },
  {
    question: "Why are prices different in Pakistan?",
    answer:
      "Projects outside Pakistan carry international transfer and platform fees, currency conversion and calls across time zones. International prices are set to cover those, so the work itself costs the same.",
  },
];
