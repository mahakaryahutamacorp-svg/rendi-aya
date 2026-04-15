/** Ganti dengan nomor WhatsApp bisnis (kode negara tanpa +), contoh: 6281234567890 */
export const WHATSAPP_NUMBER = "6281234567890";

export function getWhatsAppOrderUrl(message?: string): string {
  const text =
    message ??
    "Halo Asia Jaya Finishing & Printing, saya ingin konsultasi order percetakan.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
