import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { trackAttrs } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/contact";

/**
 * "WhatsApp me": opens a chat with the first message already written.
 * Renders nothing until siteConfig.whatsapp is set, like BookCallButton.
 */
export function WhatsAppButton({
  placement,
  message,
  variant = "secondary",
  size = "lg",
  className,
  onClick,
}: {
  placement: string;
  message?: string;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
  onClick?: () => void;
}) {
  const href = whatsappUrl(message);
  if (!href) return null;

  return (
    <Button
      href={href}
      external
      variant={variant}
      size={size}
      className={className}
      onClick={onClick}
      {...trackAttrs("whatsapp_click", placement)}
    >
      WhatsApp me
      <MessageCircle size={16} />
    </Button>
  );
}
