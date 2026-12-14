import { Link } from "react-router-dom";
import { siteConfig } from "../data/siteConfig";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h2 className="footer-title">
              {siteConfig.brandName} — {siteConfig.subtitle}
            </h2>
            <p>
              Gastronomia italiana descomplicada e coquetelaria autoral na Praça
              Berta Starosta, Bom Fim.
            </p>
          </div>
          <div>
            <h2 className="footer-title">Navegação</h2>
            <ul className="footer-links">
              <li>
                <Link to="/cardapio">Cardápio Completo</Link>
              </li>
              <li>
                <Link to="/drinks">Carta de Drinks</Link>
              </li>
              <li>
                <Link to="/galeria">Galeria Visual</Link>
              </li>
              <li>
                <Link to="/reservas">Reservar Mesa</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="footer-title">Localização e Contato</h2>
            <ul className="footer-links">
              <li>{siteConfig.address}</li>
              <li>{siteConfig.hours}</li>
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {siteConfig.instagramHandle} no Instagram
                </a>
              </li>
              <li>
                <Link to="/contato">Formulário &amp; WhatsApp</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            &copy; 2026 Basta Bar Italiano — Projeto acadêmico de
            Desenvolvimento Web Mobile (React).
          </span>
          <span>WhatsApp exemplo: {siteConfig.whatsappDisplay}</span>
        </div>
      </div>
    </footer>
  );
}
