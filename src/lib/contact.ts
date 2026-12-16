import { siteConfig } from "@/data/config";

/** The default first message, so the visitor only has to press send. */
export const WHATSAPP_GREETING = "Hi Waleed, I found you on waleedajaz.com and I'd like to talk about a project.";

/** A wa.me link with the message pre-filled, or null when no number is set. */
export function whatsappUrl(message: string = WHATSAPP_GREETING): string | null {
  const digits = siteConfig.whatsapp.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
