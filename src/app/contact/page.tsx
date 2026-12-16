import type { Metadata } from "next";
import { ArrowUpRight, CalendarDays, Mail, MessageCircle } from "lucide-react";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionLabel } from "@/components/ui/Section";
import { QuoteFormFromUrl } from "@/components/quote/QuoteFormFromUrl";
import { trackAttrs } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/contact";
import { siteConfig } from "@/data/config";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with Waleed Ajaz, creative and full-stack developer in Doha and Islamabad: WhatsApp, a 30-minute call, email, or a short brief. Replies within one working day.",
  path: "/contact",
});

/*
 * Every way to reach me on one page, fastest first, then the brief form for
 * anyone who'd rather write it down. The floating "Let's talk" button hides
 * here, because this page is what it opens.
 */
export default function ContactPage() {
  const whatsapp = whatsappUrl();

  const channels = [
    whatsapp && {
      title: "WhatsApp",
      line: "The fastest way to reach me. The first message is already written.",
      action: "Start a chat",
      href: whatsapp,
      icon: MessageCircle,
      track: trackAttrs("whatsapp_click", "contact-page"),
    },
    siteConfig.bookingUrl && {
      title: "Book a call",
      line: "30 minutes on what you're making. Pick any time that suits you.",
      action: "See open times",
      href: siteConfig.bookingUrl,
      icon: CalendarDays,
      track: trackAttrs("booking_click", "contact-page"),
    },
    {
      title: "Email",
      line: siteConfig.email,
      action: "Write an email",
      href: `mailto:${siteConfig.email}`,
      icon: Mail,
      track: trackAttrs("email_click", "contact-page"),
    },
  ].filter(Boolean) as {
    title: string;
    line: string;
    action: string;
    href: string;
    icon: typeof Mail;
    track: Record<string, string>;
  }[];

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbs([{ name: "Contact", path: "/contact" }]) }} />

      <PageHeader
        label="Contact"
        title="Let's talk"
        intro={`Websites, software, or posts and design: tell me what you need and you'll hear back within one working day. ${siteConfig.location}, working with clients anywhere.`}
      >
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <li key={channel.title}>
                <a
                  href={channel.href}
                  {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...channel.track}
                  className="group border-border-strong bg-background hover:border-accent flex h-full flex-col rounded-[var(--radius-lg)] border p-6 transition-colors"
                >
                  <span className="bg-plane-1 text-accent flex h-10 w-10 items-center justify-center rounded-full">
                    <Icon size={18} aria-hidden />
                  </span>
                  <span className="font-display text-foreground mt-5 text-2xl font-bold tracking-tight">
                    {channel.title}
                  </span>
                  <span className="text-foreground-muted mt-2 text-sm leading-relaxed break-words">{channel.line}</span>
                  <span className="text-foreground group-hover:text-accent mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium transition-colors">
                    {channel.action}
                    <ArrowUpRight size={14} aria-hidden />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </PageHeader>

      <Container className="grid grid-cols-1 gap-8 py-20 sm:py-28 lg:grid-cols-[var(--rail)_1fr] lg:gap-[var(--rail-gap)]">
        <div>
          <SectionLabel as="p">Or send a brief</SectionLabel>
        </div>
        <div className="min-w-0">
          <h2 className="font-display text-h2 text-foreground max-w-[20ch]">
            Rather write it down? Two short steps.
          </h2>
          <p className="text-foreground-muted mt-4 max-w-[52ch] text-base leading-relaxed">
            What you&apos;re making, a rough budget and when you need it. I reply with questions if I
            have them and a ballpark if I don&apos;t.
          </p>
          <div className="mt-10">
            <QuoteFormFromUrl placement="contact-page" />
          </div>
        </div>
      </Container>
    </>
  );
}
