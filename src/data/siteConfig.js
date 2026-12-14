export const siteConfig = {
  brandName: "BASTA",
  subtitle: "Itália no Copo",
  address: "Rua Vasco da Gama, 270 — Bom Fim, Porto Alegre/RS",
  hours: "Terça a Sábado, 18h30 às 00h00",
  instagramHandle: "@basta_poa",
  instagramUrl: "https://www.instagram.com/basta_poa/",
  whatsappNumber: "5551999990000",
  whatsappDisplay: "(51) 99999-0000",
};

export function getWhatsAppUrl(message) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
