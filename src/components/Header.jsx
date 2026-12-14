import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { siteConfig } from "../data/siteConfig";

const navItems = [
  { to: "/", label: "Início", end: true },
  { to: "/cardapio", label: "Cardápio" },
  { to: "/drinks", label: "Drinks" },
  { to: "/sobre", label: "Sobre" },
  { to: "/galeria", label: "Galeria" },
  { to: "/reservas", label: "Reservas" },
  { to: "/eventos", label: "Eventos" },
  { to: "/contato", label: "Contato" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-nav-wrap">
        <div className="header-inner">
          <Link className="brand-link" to="/" onClick={() => setMenuOpen(false)}>
            <img
              className="brand-logo"
              src="/img/logo-basta.png"
              alt="Logotipo Basta Bar Italiano"
              width="48"
              height="48"
            />
            <span className="brand-text">
              <span className="brand-title">{siteConfig.brandName}</span>
              <span className="brand-subtitle">{siteConfig.subtitle}</span>
            </span>
          </Link>
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "Fechar Menu" : "Menu"}
          </button>
        </div>

        <nav
          className={`site-nav${menuOpen ? " is-open" : ""}`}
          id="menu-principal"
          aria-label="Navegação principal"
        >
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `nav-link${isActive ? " is-active" : ""}`
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
