/**
 * Green WhatsApp button that floats in the bottom-right corner on every page.
 */
import { WhatsAppIcon } from "./Icon";
import { waLink } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ZERO DOT Tech on WhatsApp"
      className="wa-float fixed bottom-[calc(18px+env(safe-area-inset-bottom))] right-[calc(18px+env(safe-area-inset-right))] z-50 hidden min-h-14 items-center md:inline-flex gap-2.5 rounded-full bg-whatsapp px-4 font-bold text-whatsapp-ink shadow-lift transition-transform hover:scale-105 sm:px-5"
    >
      <WhatsAppIcon size={26} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
