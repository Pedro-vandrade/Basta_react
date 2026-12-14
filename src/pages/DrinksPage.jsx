import { useState } from "react";
import { Link } from "react-router-dom";
import { drinkCategories } from "../data/drinksData";

export default function DrinksPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const visibleCategories =
    activeCategory === "all"
      ? drinkCategories
      : drinkCategories.filter((cat) => cat.id === activeCategory);

  return (
    <>
      <section className="page-banner page-banner--drinks">
        <div className="container">
          <span className="eyebrow">Itália no Copo</span>
          <h1>Carta de Drinks &amp; Spritz</h1>
          <p>
            Uma seleção dedicada ao universo do Spritz, criações autorais com
            ingredientes italianos e brasileiros, clássicos e mocktails.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container content-with-aside">
          <div>
            <div
              className="filter-bar"
              role="group"
              aria-label="Filtrar categorias de bebidas"
            >
              <button
                className={`filter-btn${activeCategory === "all" ? " is-active" : ""}`}
                type="button"
                onClick={() => setActiveCategory("all")}
              >
                Todos
              </button>
              {drinkCategories.map((cat) => (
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
                          {item.abv && (
                            <span className="badge badge--abv">{item.abv}</span>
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

          <aside className="aside-box aside-box--drinks">
            <h3>Harmonização na Praça</h3>
            <p>
              <strong>Aperol ou Gaspare Spritz:</strong> vão super bem com a{" "}
              <em>Burrata</em> ou a <em>Polenta</em> crocante.
            </p>
            <p>
              <strong>Negroni ou Bitter Giuseppe:</strong> equilibram a
              cremosidade do <em>Rigatoni alla Carbonara</em>.
            </p>
            <p>
              <strong>Espresso Martini:</strong> fecha a noite em dupla perfeita
              com o <em>Mousse al Cioccolato</em>.
            </p>
            <Link className="btn btn-primary" to="/reservas">
              Reservar Mesa
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
