import { getWhatsAppUrl } from "../data/siteConfig";

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={getWhatsAppUrl("Olá! Vim pelo site do Basta.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Atendimento rápido via WhatsApp"
    >
      WhatsApp
    </a>
  );
}
