import { site } from "@/content/site";

/** Link that opens a WhatsApp chat with ZERO DOT Tech, with a ready message. */
export function waLink(message: string = site.whatsappDefaultMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Link that opens WhatsApp with a customer's number (used in emails and admin). */
export function waLinkTo(phone10: string, message?: string) {
  const digits = phone10.replace(/\D/g, "").slice(-10);
  const base = `https://wa.me/91${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
