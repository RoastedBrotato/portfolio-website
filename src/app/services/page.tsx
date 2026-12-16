import type { Metadata } from "next";
import { JsonLd, pageMetadata, servicesGraph } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Faq } from "@/components/pricing/Faq";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { PackageCard } from "@/components/pricing/PackageCard";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { TrackView } from "@/components/TrackView";
import { RegionPrice } from "@/components/pricing/RegionPrice";
import { RegionSwitch } from "@/components/pricing/RegionPricing";
import { customQuote, faqs, packages, processSteps } from "@/data/pricing";
import { siteConfig } from "@/data/config";

export const metadata: Metadata = pageMetadata({
  title: "Web Design, Software & Creative Services",
  description:
    "Services from a creative and full-stack developer in Doha and Islamabad: landing pages, brand websites and interactive 3D, plus web apps, in-house software and APIs, and social media, design and creative strategy. Packages and starting prices.",
  path: "/services",
});

/** The two other services pages, linked under the website packages. */
const MORE = [
  {
    title: "Software",
    line: "Web apps, in-house business software, APIs and databases, in Python, Go, Rust, Laravel or TypeScript.",
    href: "/services/software",
    cta: "Software services",
  },
  {
    title: "Creative",
    line: "Social media posts and reels, brand identity and design, and the creative strategy behind them.",
    href: "/services/creative",
    cta: "Creative packages and prices",
  },
];

/*
 * Formerly /pricing, which now redirects here (next.config.ts). The analytics
 * event keeps its old name so the numbers stay continuous across the rename.
 * No embedded form: every CTA goes to /quote, the one form on the site.
 */
export default function ServicesPage() {
  return (
    <>
      <TrackView event="pricing_view" />
      <JsonLd
        data={servicesGraph(
          [...packages, customQuote].map((pkg) => ({
            name: pkg.name,
            description: pkg.outcome,
            url: `${siteConfig.siteUrl}/services#${pkg.id}`,
          })),
          faqs,
        )}
      />

      <PageHeader
        label="Services"
        title="Packages"
        intro="Three starting points and a custom option. Every project gets a fixed price in writing before anything starts — these are where the conversation begins."
      >
        <RegionSwitch className="mt-6" />
        <div className="mt-8">
          <BookCallButton placement="pricing-header" size="md" />
        </div>
      </PageHeader>

      <Section id="packages" label="Starting points">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.id} delay={Math.min((i % 2) * 0.08, 0.16)} className="h-full">
              <PackageCard
                id={pkg.id}
                name={pkg.name}
                outcome={pkg.outcome}
                price={<RegionPrice price={pkg.startingFrom} />}
                timeline={pkg.timeline}
                includes={pkg.includes}
                href={`/quote?package=${pkg.id}`}
                cta="Request a quote"
                highlighted={pkg.highlighted}
              />
            </Reveal>
          ))}
          <Reveal delay={0.08} className="h-full">
            <PackageCard
              id={customQuote.id}
              name={customQuote.name}
              outcome={customQuote.outcome}
              includes={customQuote.includes}
              href={`/quote?package=${customQuote.id}`}
              cta="Describe your project"
              footer={<BookCallButton placement="pricing-custom" size="md" className="w-full" />}
            />
          </Reveal>
        </div>
      </Section>

      <Section id="more" label="Beyond websites" tone="plane-1">
        <h2 className="font-display text-h2 text-foreground max-w-[22ch]">
          The software under the site, and the content around it.
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {MORE.map((item, i) => (
            <Reveal key={item.href} delay={Math.min(i * 0.08, 0.16)} className="h-full">
              <Link
                href={item.href}
                className="group border-border-strong bg-background hover:border-accent flex h-full flex-col rounded-[var(--radius-lg)] border p-6 transition-colors sm:p-8"
              >
                <h3 className="font-display text-foreground text-2xl font-bold tracking-tight">{item.title}</h3>
                <p className="text-foreground-muted mt-3 text-base leading-relaxed">{item.line}</p>
                <span className="text-foreground group-hover:text-accent mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium transition-colors">
                  {item.cta}
                  <ArrowRight size={14} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="process" label="How it works" labelAs="p">
        <h2 className="font-display text-h2 text-foreground max-w-2xl font-bold tracking-tight">
          How a project works
        </h2>
        <ol className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
          {processSteps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={Math.min(i * 0.06, 0.18)}>
                <span className="text-accent font-mono text-sm font-bold tracking-[0.16em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="border-border-strong text-foreground mt-3 border-t pt-4 text-sm font-medium">
                  {step.title}
                </h3>
                <p className="text-foreground-muted mt-3 text-sm leading-relaxed">
                  {step.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="faq" label="FAQ" tone="plane-1">
        <Faq items={faqs} />
      </Section>

      <ContactCTA />
    </>
  );
}
