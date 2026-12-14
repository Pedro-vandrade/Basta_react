import { useState } from "react";
import { Link } from "react-router-dom";
import { menuCategories } from "../data/menuData";

export default function CardapioPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const visibleCategories =
    activeCategory === "all"
      ? menuCategories
      : menuCategories.filter((cat) => cat.id === activeCategory);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">Cozinha Italiana Descomplicada</span>
          <h1>Cardápio de Comidas</h1>
          <p>
            Petiscos para abrir o apetite, pratos feitos para dividir na mesa da
            praça, massas, pizzas e sobremesas artesanais.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container content-with-aside">
          <div>
            <div
              className="filter-bar"
              role="group"
              aria-label="Filtrar categorias do cardápio"
            >
              <button
                className={`filter-btn${activeCategory === "all" ? " is-active" : ""}`}
                type="button"
                onClick={() => setActiveCategory("all")}
              >
                Todos
              </button>
              {menuCategories.map((cat) => (
                <button
                  key={cat.id}
                  className={`filter-btn${activeCategory === cat.id ? " is-active" : ""}`}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {visibleCategories.map((category) => (
              <section className="menu-category" key={category.id}>
                <h2 className="menu-category-title">{category.label}</h2>
                <ul className="menu-list">
                  {category.items.map((item) => (
                    <li className="menu-item" key={item.name}>
                      <div className="menu-item-top">
                        <span className="menu-item-name">
                          {item.name}
                          {item.badge && (
                            <span className="badge badge--vegan">
                              {item.badge}
                            </span>
                          )}
                        </span>
                        <span className="menu-item-price">{item.price}</span>
                      </div>
                      <p className="menu-item-desc">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <aside className="aside-box">
            <h3>Sugestão da Casa</h3>
            <p>
              Para começar a noite na praça: combine o{" "}
              <strong>Supplì al Telefono</strong> com o nosso{" "}
              <strong>Limoncello Spritz</strong> feito na casa.
            </p>
            <p>
              Todas as pizzas Marguerita e Zucchini podem ser pedidas na versão
              vegana — avise ao garçom.
            </p>
            <Link className="btn btn-primary" to="/drinks">
              Ver Carta de Drinks
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
