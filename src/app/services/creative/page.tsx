import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { JsonLd, breadcrumbs, pageMetadata, servicesGraph } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { PackageCard } from "@/components/pricing/PackageCard";
import { Faq } from "@/components/pricing/Faq";
import { RegionPrice } from "@/components/pricing/RegionPrice";
import { RegionSwitch } from "@/components/pricing/RegionPricing";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { creativePackages } from "@/data/pricing";
import { creativeFaqs } from "@/data/services";
import { siteConfig } from "@/data/config";

export const metadata: Metadata = pageMetadata({
  title: "Social Media Content, Brand Design & Creative Strategy",
  description:
    "Social media posts and reels, brand identity and design, and creative strategy from a creative developer in Doha and Islamabad. Monthly content packages and fixed-price brand work, with starting prices.",
  path: "/services/creative",
});

/** Work on the site that shows this side of things. Each links to the real thing. */
const PROOF = [
  {
    title: "Habesha",
    line: "Art direction for an Ethiopian coffee house: a palette sampled from the café's own video, folk-art illustration and a hand-painted jebena.",
    href: "https://habesha.pk/",
    external: true,
  },
  {
    title: "Reflash Pro reels",
    line: "Motion graphics for an ECU remapping business, made in code with Remotion, including a portrait reel for Instagram.",
    href: "/blog/back-to-isb",
    external: false,
  },
  {
    title: "My own identity",
    line: "The zigzag W, the paper-and-cobalt palette and the share cards, with a press kit anyone can download.",
    href: "/brand",
    external: false,
  },
];

/*
 * The creative half that isn't a website: social content, brand design and
 * creative strategy. Same shape as /services: priced cards in the visitor's
 * currency, proof, FAQ, the ask.
 */
export default function CreativePage() {
  return (
    <>
      <JsonLd
        data={servicesGraph(
          creativePackages.map((pkg) => ({
            name: pkg.name,
            description: pkg.outcome,
            url: `${siteConfig.siteUrl}/services/creative#${pkg.id}`,
          })),
          creativeFaqs,
        )}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbs([
            { name: "Services", path: "/services" },
            { name: "Creative", path: "/services/creative" },
          ]),
        }}
      />

      <PageHeader
        label="Services · Creative"
        title="Social media, design and creative strategy"
        intro="Posts and reels, brand identities and the plan behind them, from the same person who builds the website. So the feed, the brand and the site finally look like one company."
      >
        <RegionSwitch className="mt-6" />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <BookCallButton placement="creative-header" size="md" />
          <Link
            href="/quote?package=social-content"
            className="text-foreground-muted hover:text-foreground inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
          >
            Tell me what you need
            <ArrowRight size={14} />
          </Link>
        </div>
      </PageHeader>

      <Section id="packages" label="Packages">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {creativePackages.map((pkg, i) => (
            <Reveal key={pkg.id} delay={Math.min(i * 0.08, 0.16)} className="h-full">
              <PackageCard
                id={pkg.id}
                name={pkg.name}
                outcome={pkg.outcome}
                price={
                  <>
                    <RegionPrice price={pkg.startingFrom} />
                    {pkg.priceSuffix ? (
                      <span className="text-foreground-subtle ml-1.5 text-sm whitespace-nowrap">{pkg.priceSuffix}</span>
                    ) : null}
                  </>
                }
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

      <Section id="proof" label="Where you've seen it" tone="plane-1">
        <h2 className="font-display text-h2 text-foreground max-w-[22ch]">
          Design and motion, made by someone who also ships the code.
        </h2>
        <ul className="border-border-strong divide-border mt-12 divide-y border-y">
          {PROOF.map((item) => (
            <li key={item.title}>
              <Link
                href={item.href}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group grid grid-cols-1 gap-2 py-6 sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)_auto] sm:items-center sm:gap-8"
              >
                <h3 className="font-display text-foreground group-hover:text-accent text-2xl font-bold tracking-tight transition-colors">
                  {item.title}
                </h3>
                <p className="text-foreground-muted max-w-[60ch] text-base leading-relaxed">{item.line}</p>
                {item.external ? (
                  <ArrowUpRight size={18} className="text-foreground-subtle hidden sm:block" aria-hidden />
                ) : (
                  <ArrowRight size={18} className="text-foreground-subtle hidden sm:block" aria-hidden />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="faq" label="FAQ">
        <Faq items={creativeFaqs} />
      </Section>

      <ContactCTA tone="plane-1" />
    </>
  );
}
