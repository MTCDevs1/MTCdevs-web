// Datos de contacto y del sitio en un solo lugar.
export const SITE_URL = "https://www.mtcdevs.com";
export const EMAIL = "martin@mtcdevs.com";

// Número de WhatsApp en formato internacional, sin "+" ni espacios.
export const WHATSAPP_NUMBER = "59898682103";
export const WHATSAPP_DISPLAY = "+598 98 682 103";

export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const WHATSAPP_DEFAULT_TEXT =
  "Hola, vi la web de MTCDevs y quiero consultar por mi negocio.";
