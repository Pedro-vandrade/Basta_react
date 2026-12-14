import { Link } from "react-router-dom";
import { getWhatsAppUrl, siteConfig } from "../data/siteConfig";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="animate-in">
            <span className="eyebrow">Bom Fim • Porto Alegre</span>
            <h1>Gastronomia italiana descomplicada e Spritz na praça.</h1>
            <p className="hero-lead">
              Nos fundos do Zanza, com vista para a Praça Berta Starosta, o
              Basta combina quitutes italianos para compartilhar, massas
              artesanais, pizzas e uma carta vibrante de Spritz e coquetéis
              autorais.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/cardapio">
                Explorar Cardápio
              </Link>
              <Link className="btn btn-secondary" to="/drinks">
                Carta de Drinks
              </Link>
            </div>
          </div>
          <div className="hero-media animate-in">
            <img
              className="hero-photo"
              src="https://www.aperol.com/app/uploads/2023/06/Aperol-Spritz-Pouring-Header-scaled-2-6485a8b61191e.jpeg"
              alt="Taça de Aperol Spritz sendo servida com laranja fresca"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-header">
            <span className="eyebrow">Destaques da Casa</span>
            <h2>Do forno e da coquetelaria direto para a mesa</h2>
            <p className="lead">
              Clássicos italianos revisitados para dividir com os amigos em um
              clima boêmio e sem formalidades.
            </p>
          </header>
          <div className="cards-grid cards-grid--3">
            <article className="card">
              <img
                className="card-img"
                src="http://static1.squarespace.com/static/637fc72aa81496773e14dd9d/t/63d32df5b3b2bb67c57a3a85/1674784279196/q2wjFb9.jpg?format=1500w"
                alt="Bolinhos dourados de arancini italianos"
              />
              <span className="badge">Per Iniciare</span>
              <h3>Supplì al Telefono</h3>
              <p>
                O clássico arancini de Roma: bolinho frito de risoto à base de
                tomates italianos recheado com mozzarella (4 unid. — R$ 40).
              </p>
            </article>
            <article className="card">
              <img
                className="card-img"
                src="https://seasonedandsalted.com/wp-content/uploads/2024/04/rigatoni-carbonara-12.jpg"
                alt="Prato de Rigatoni alla Carbonara"
              />
              <span className="badge">Pasta</span>
              <h3>Rigatoni alla Carbonara</h3>
              <p>
                Preparado na tradição italiana com guanciale crocante, creme de
                gemas, queijo parmesão e pimenta preta moída na hora (R$ 72).
              </p>
            </article>
            <article className="card">
              <img
                className="card-img"
                src="https://anthonymichaelcontrino.com/wp-content/uploads/2023/03/Negroni-2.jpg"
                alt="Copo baixo de Negroni com casca de laranja"
              />
              <span className="badge badge--abv">Itália no Copo</span>
              <h3>Spritz &amp; Clássicos</h3>
              <p>
                Carta dedicada com 6 versões de Spritz (Limoncello, Aperol,
                Hugo, Gaspare, Rosso e Vini), além de Negroni e drinks autorais.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container content-with-aside">
          <div>
            <span className="eyebrow">O Segredo do Bom Fim</span>
            <h2>Como chegar ao Basta</h2>
            <p>
              Estamos na <strong>Rua Vasco da Gama, 270</strong>, dividindo
              endereço com o Zanza. Para viver a experiência completa, basta
              atravessar o corredor do Zanza até os fundos da casa, onde o Basta
              abre para a acolhedora <strong>Praça Berta Starosta</strong>.
            </p>
            <p>
              Um refúgio urbano ao ar livre e em salão rústico-contemporâneo
              para happy hour, primeiro encontro ou jantar prolongado até a
              meia-noite.
            </p>
            <Link className="btn btn-outline" to="/sobre">
              Conheça nossa história
            </Link>
          </div>
          <aside className="aside-box">
            <h3>Horários &amp; Atendimento</h3>
            <p>
              <strong>Terça a Sábado:</strong>
              <br />
              18h30 às 00h00
            </p>
            <p>
              <strong>Domingo e Segunda:</strong>
              <br />
              Fechado
            </p>
            <p>
              <strong>Endereço:</strong>
              <br />
              {siteConfig.address}
            </p>
            <a
              className="btn btn-whatsapp"
              href={getWhatsAppUrl("Olá! Gostaria de falar com o Basta.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chamar no WhatsApp
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
