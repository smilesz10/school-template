import { MessageCircle } from "lucide-react";
import type { SchoolConfig } from "@/config/school.config";
import { buildWhatsAppUrl } from "@/lib/format";

interface WhatsAppButtonProps {
  school: SchoolConfig;
}

export function WhatsAppButton({ school }: WhatsAppButtonProps) {
  const whatsappUrl = buildWhatsAppUrl(school.whatsapp, school.whatsappMessage);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${school.shortName} on WhatsApp`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border-2 border-white bg-accent px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-accent-dark sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
