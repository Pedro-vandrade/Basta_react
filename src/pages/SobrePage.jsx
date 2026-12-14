import { Link } from "react-router-dom";

export default function SobrePage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">Nossa História</span>
          <h1>Um reduto italiano escondido no coração do Bom Fim</h1>
          <p>
            Raízes familiares italianas traduzidas em um bar leve, para
            compartilhar pratos e bons drinks ao ar livre.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container content-with-aside">
          <article>
            <h2>Italiano informal, sem perder a alma</h2>
            <p>
              O Basta nasceu em dezembro de 2025 pelas mãos da empreendedora e
              chef <strong>Laura Matiotti Alves</strong>, que já comandava o
              Zanza desde 2022 no número 270 da Rua Vasco da Gama. Inspirada em
              suas origens italianas, a proposta sempre foi fugir da rigidez dos
              restaurantes tradicionais e criar um barzinho acolhedor, vibrante
              e fácil de curtir.
            </p>
            <p>
              Para chegar ao Basta, o visitante atravessa o corredor do Zanza e
              descobre um espaço rústico-contemporâneo voltado para a{" "}
              <strong>Praça Berta Starosta</strong> — transformando a
              convivência noturna do bairro com mesas, luzes e movimento até a
              meia-noite.
            </p>

            <h3>Nossa trajetória no Bom Fim</h3>
            <ol className="timeline">
              <li className="timeline-item">
                <h3>2022 — O início na Vasco da Gama</h3>
                <p>
                  Inauguração do Zanza no nº 270, criando a base criativa e
                  gastronômica na esquina com a praça.
                </p>
              </li>
              <li className="timeline-item">
                <h3>Dezembro de 2025 — Nasce o Basta</h3>
                <p>
                  Abertura do bar italiano nos fundos da casa, com carta
                  dedicada de Spritz, petiscos de rua italianos, massas e
                  pizzas.
                </p>
              </li>
              <li className="timeline-item">
                <h3>2026 — Vida na Praça Berta Starosta</h3>
                <p>
                  Consolidação como ponto de encontro do Bom Fim, unindo
                  vizinhos, amigos e amantes da coquetelaria clássica e autoral.
                </p>
              </li>
            </ol>
          </article>

          <aside className="aside-box">
            <h3>Pilares da Casa</h3>
            <p>
              <strong>1. Cozinha para dividir:</strong> arancinis, frituras
              napolitanas, crudos e focaccia tostada no forno de pizza.
            </p>
            <p>
              <strong>2. Itália no Copo:</strong> limoncello artesanal da casa,
              seis variações de Spritz e releituras autorais.
            </p>
            <p>
              <strong>3. Clima de praça:</strong> atendimento próximo e ambiente
              aberto para a vizinhança.
            </p>
            <Link className="btn btn-outline" to="/galeria">
              Ver Fotos do Basta
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
