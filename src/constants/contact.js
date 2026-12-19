export const WHATSAPP_NUMBER = "919744477168";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
export const INSTAGRAM_LINK = "https://www.instagram.com/nexora.guidancee/";

export function createWhatsAppMessageLink(message) {
  return `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
}
