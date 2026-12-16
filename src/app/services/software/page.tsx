import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd, breadcrumbs, pageMetadata, servicesGraph } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { PackageCard } from "@/components/pricing/PackageCard";
import { Faq } from "@/components/pricing/Faq";
import { EngineeringRange } from "@/components/sections/EngineeringRange";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { processSteps, softwareServices } from "@/data/pricing";
import { softwareFaqs, softwareStack } from "@/data/services";
import { siteConfig } from "@/data/config";

export const metadata: Metadata = pageMetadata({
  title: "Full-Stack & Custom Software Development: Python, Go, Rust, Laravel",
  description:
    "A full-stack software developer in Doha and Islamabad for web apps, SaaS, in-house business software, APIs and databases, in Python, Go, Rust, Laravel, Node.js and PostgreSQL. Fixed price per milestone.",
  path: "/services/software",
});

/*
 * The software half of what I sell: the page someone lands on from a search
 * for a full-stack, Python, Go, Rust or Laravel developer, or for in-house
 * software. Packages up top (no prices: see softwareServices), then the stack
 * as prose a search engine can read, then the proof, then the ask.
 */
export default function SoftwarePage() {
  return (
    <>
      <JsonLd
        data={servicesGraph(
          softwareServices.map((pkg) => ({
            name: pkg.name,
            description: pkg.outcome,
            url: `${siteConfig.siteUrl}/services/software#${pkg.id}`,
          })),
          softwareFaqs,
        )}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbs([
            { name: "Services", path: "/services" },
            { name: "Software", path: "/services/software" },
          ]),
        }}
      />

      <PageHeader
        label="Services · Software"
        title="Full-stack software, built to keep running"
        intro={
          <>
            Web apps, in-house business software, APIs and the databases under them, from one
            full-stack developer in Doha and Islamabad. Python, Go, Rust, Laravel and TypeScript, on
            PostgreSQL. You get a fixed price per milestone, in writing, before anything starts.
          </>
        }
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <BookCallButton placement="software-header" size="md" />
          <Link
            href="/quote?package=business-software"
            className="text-foreground-muted hover:text-foreground inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
          >
            Or describe the project
            <ArrowRight size={14} />
          </Link>
        </div>
      </PageHeader>

      <Section id="packages" label="What I build">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {softwareServices.map((pkg, i) => (
            <Reveal key={pkg.id} delay={Math.min(i * 0.08, 0.16)} className="h-full">
              <PackageCard
                id={pkg.id}
                name={pkg.name}
                outcome={pkg.outcome}
                timeline={pkg.timeline}
                includes={pkg.includes}
                href={`/quote?package=${pkg.id}`}
                cta="Request a quote"
                highlighted={pkg.highlighted}
                stacked
              />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="stack" label="The stack" tone="plane-1">
        <h2 className="font-display text-h2 text-foreground max-w-[22ch]">
          The language your team can maintain, not the one I like best.
        </h2>
        <dl className="border-border-strong divide-border mt-12 divide-y border-y">
          {softwareStack.map((row) => (
            <div
              key={row.name}
              className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] sm:gap-8"
            >
              <dt>
                <h3 className="font-display text-foreground text-2xl font-bold tracking-tight">{row.name}</h3>
              </dt>
              <dd>
                <p className="text-foreground-muted max-w-[60ch] text-base leading-relaxed">{row.body}</p>
                {row.proof ? (
                  <Link
                    href={row.proof.href}
                    className="text-foreground hover:text-accent mt-3 inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
                  >
                    {row.proof.label}
                    <ArrowRight size={14} />
                  </Link>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <EngineeringRange label="Built and running" />

      <Section id="process" label="How it works" labelAs="p" tone="plane-1">
        <h2 className="font-display text-h2 text-foreground max-w-2xl font-bold tracking-tight">
          How a project works
        </h2>
        <ol className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
          {processSteps.map((step, i) => (
            <li key={step.title}>
              <span className="text-accent font-mono text-sm font-bold tracking-[0.16em]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="border-border-strong text-foreground mt-3 border-t pt-4 text-sm font-medium">
                {step.title}
              </h3>
              <p className="text-foreground-muted mt-3 text-sm leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="faq" label="FAQ">
        <Faq items={softwareFaqs} />
      </Section>

      <ContactCTA tone="plane-1" />
    </>
  );
}
