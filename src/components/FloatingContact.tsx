"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { CalendarDays, FileText, Mail, MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/data/config";
import { trackAttrs } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/contact";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";

/** Pages that already are the contact page, or aren't for clients. */
const HIDDEN_ON = ["/contact", "/quote", "/admin"];

/**
 * "Let's talk": a pill in the bottom-right corner on every page, once the
 * visitor has scrolled past the first screen. It opens to every way of getting
 * in touch (WhatsApp, a call, email, the brief form), so wherever someone
 * decides they want to talk, the next step is one tap away.
 */
export function FloatingContact() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  // The page the menu was opened on: navigating away closes it, without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn !== null && openOn === pathname;
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpenOn(null);
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpenOn(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  if (HIDDEN_ON.some((path) => pathname?.startsWith(path))) return null;

  const whatsapp = whatsappUrl();
  const options = [
    whatsapp && {
      label: "WhatsApp me",
      detail: "Usually the fastest reply",
      href: whatsapp,
      external: true,
      icon: MessageCircle,
      track: trackAttrs("whatsapp_click", "floating"),
    },
    siteConfig.bookingUrl && {
      label: "Book a 30-minute call",
      detail: "Pick a time that suits you",
      href: siteConfig.bookingUrl,
      external: true,
      icon: CalendarDays,
      track: trackAttrs("booking_click", "floating"),
    },
    {
      label: "Send a brief",
      detail: "A short form, reply in one working day",
      href: "/quote",
      external: false,
      icon: FileText,
      track: {},
    },
    {
      label: "Email",
      detail: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      external: true,
      icon: Mail,
      track: trackAttrs("email_click", "floating"),
    },
  ].filter(Boolean) as {
    label: string;
    detail: string;
    href: string;
    external: boolean;
    icon: typeof Mail;
    track: Record<string, string>;
  }[];

  const visible = scrolled || open;
  const motion = reduceMotion ? { duration: 0 } : { duration: 0.2, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <div
      ref={rootRef}
      className="fixed right-4 z-[80] flex flex-col items-end gap-3 sm:right-6"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom))" }}
    >
      <AnimatePresence>
        {open ? (
          <m.div
            id="floating-contact-menu"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={motion}
            className="border-border-strong bg-background w-[min(20rem,calc(100vw-2rem))] origin-bottom-right overflow-hidden rounded-[var(--radius-lg)] border shadow-[0_12px_40px_-12px_rgba(20,16,10,0.35)]"
          >
            <p className="text-foreground border-border border-b px-5 py-4 text-sm font-medium">
              How would you like to talk?
            </p>
            <ul className="divide-border divide-y">
              {options.map((option) => {
                const Icon = option.icon;
                const inner = (
                  <>
                    <span className="bg-plane-1 text-accent flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
                      <Icon size={16} aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="text-foreground block text-sm font-medium">{option.label}</span>
                      <span className="text-foreground-subtle block truncate text-xs">{option.detail}</span>
                    </span>
                  </>
                );
                const className =
                  "hover:bg-plane-1 flex items-center gap-3 px-5 py-3.5 transition-colors focus-visible:bg-plane-1";
                return (
                  <li key={option.label}>
                    {option.external ? (
                      <a
                        href={option.href}
                        {...(option.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className={className}
                        {...option.track}
                      >
                        {inner}
                      </a>
                    ) : (
                      <Link href={option.href} className={className} {...option.track}>
                        {inner}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </m.div>
        ) : null}
      </AnimatePresence>

      <m.button
        type="button"
        aria-expanded={open}
        aria-controls="floating-contact-menu"
        onClick={() => setOpen(!open)}
        initial={false}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 16 }}
        transition={motion}
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible || undefined}
        className={cn(
          "bg-accent text-accent-foreground flex h-12 items-center gap-2 rounded-full px-5 text-sm font-medium shadow-[0_8px_24px_-8px_rgba(20,16,10,0.45)] transition-[background-color] hover:brightness-110",
          !visible && "pointer-events-none",
        )}
      >
        {open ? <X size={16} aria-hidden /> : <MessageCircle size={16} aria-hidden />}
        {open ? "Close" : "Let's talk"}
      </m.button>
    </div>
  );
}
