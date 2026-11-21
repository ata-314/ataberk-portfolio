// The WhatsApp number never sits in the repo (public) or the page source: it lives in
// the WHATSAPP_NUMBER env var (digits, country code first) and is only used on the
// server, by /api/wa (the "write on WhatsApp" buttons) and /api/contact (after a send).
export function whatsappUrl(text: string) {
  const number = process.env.WHATSAPP_NUMBER?.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
