// Número do WhatsApp em formato internacional, só dígitos (ex.: 5511999999999).
// Defina VITE_WHATSAPP_NUMBER no ambiente. O número comercial padrão pode ser substituído pelo ambiente.
export const WHATSAPP_NUMBER = (import.meta.env["VITE_WHATSAPP_NUMBER"] as string | undefined)?.replace(/\D/g, "") || "5512997868121";

export function whatsappLink(message: string): string | null {
  if (!WHATSAPP_NUMBER) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}