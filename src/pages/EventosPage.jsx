import { getWhatsAppUrl } from "../data/siteConfig";

const eventFormats = [
  {
    name: "Happy Hour na Praça",
    capacity: "6 a 14 pessoas",
    menu: "Polenta, Supplì, Burrata e rodada de Spritz",
    billing: "Individual ou compartilhada",
  },
  {
    name: "Aniversário Descomplicado",
    capacity: "12 a 25 pessoas",
    menu: "Combo Per Condividere + Pizzas + Dolci",
    billing: "Comandas individuais por convidado",
  },
  {
    name: "Confraternização Corporativa",
    capacity: "20 a 40 pessoas",
    menu: "Menu fechado de entradas, massas e drinks autorais",
    billing: "Pacote fechado sob orçamento",
  },
];

export default function EventosPage() {
  return (
    <>
      <section className="page-banner page-banner--drinks">
        <div className="container">
          <span className="eyebrow">Celebrações no Bom Fim</span>
          <h1>Eventos &amp; Grupos</h1>
          <p>
            Aniversários, happy hours de equipe e encontros especiais com menu
            para compartilhar e carta de Spritz.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-header">
            <h2>Formatos de Atendimento para Grupos</h2>
            <p className="lead">
              Adaptamos o espaço interno ou as mesas externas da praça conforme
              o tamanho e o estilo do seu encontro.
            </p>
          </header>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Formato</th>
                  <th>Capacidade Sugerida</th>
                  <th>Sugestão de Menu</th>
                  <th>Comanda</th>
                </tr>
              </thead>
              <tbody>
                {eventFormats.map((format) => (
                  <tr key={format.name}>
                    <td>
                      <strong>{format.name}</strong>
                    </td>
                    <td>{format.capacity}</td>
                    <td>{format.menu}</td>
                    <td>{format.billing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container cards-grid cards-grid--2">
          <article className="card">
            <h3>Por que escolher o Basta?</h3>
            <p>
              Nosso cardápio foi pensado exatamente para dividir: enquanto os
              drinks chegam à mesa, o forno de pizza entrega focaccias tostadas,
              polpettini gratinados e pizzas artesanais em ritmo contínuo para o
              grupo todo aproveitar.
            </p>
          </article>
          <article className="card">
            <h3>Solicite um orçamento personalizado</h3>
            <p>
              Fale diretamente com nossa equipe informando a data prevista e o
              número estimado de convidados para montarmos uma proposta sob
              medida.
            </p>
            <a
              className="btn btn-whatsapp"
              href={getWhatsAppUrl(
                "Olá! Gostaria de orçamento para evento no Basta."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Orçamento no WhatsApp
            </a>
          </article>
        </div>
      </section>
    </>
  );
}
