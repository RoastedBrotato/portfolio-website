import { Plus } from "lucide-react";

/**
 * The FAQ list on the services pages. <details> keeps every answer in the
 * HTML (so it's indexed and matches the FAQPage JSON-LD) and keyboard-operable
 * with no JavaScript.
 */
export function Faq({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <div className="divide-border border-border-strong max-w-3xl divide-y border-y">
      {items.map((faq) => (
        <details key={faq.question} className="group">
          <summary className="text-foreground hover:text-accent flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-bold transition-colors [&::-webkit-details-marker]:hidden">
            {faq.question}
            <Plus
              size={18}
              aria-hidden
              className="text-accent shrink-0 transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="text-foreground-muted pb-6 text-sm leading-relaxed">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
