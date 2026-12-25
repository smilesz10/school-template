/**
 * Pure formatting helpers for contact links.
 * Contains zero school-specific data.
 */

export function sanitizePhoneDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function buildWhatsAppUrl(whatsappNumber: string, message?: string): string {
  const digits = sanitizePhoneDigits(whatsappNumber);
  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(phone: string): string {
  const trimmed = phone.trim();
  const hasPlus = trimmed.startsWith("+");
  const digits = sanitizePhoneDigits(trimmed);
  return `tel:${hasPlus ? "+" : ""}${digits}`;
}
