import { useState } from "react";
import { getWhatsAppUrl, siteConfig } from "../data/siteConfig";

const initialContact = {
  nome: "",
  email: "",
  telefone: "",
  assunto: "",
  mensagem: "",
};

export default function ContatoPage() {
  const [formData, setFormData] = useState(initialContact);
  const [feedback, setFeedback] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const { nome, email, telefone, assunto, mensagem } = formData;

    if (!nome.trim() || !email.trim() || !telefone.trim() || !assunto || !mensagem.trim()) {
      setFeedback({
        type: "error",
        message: "Por favor, preencha todos os campos obrigatórios corretamente.",
      });
      return;
    }

    setFeedback({
      type: "success",
      message: `Obrigado, ${nome}! Sua mensagem foi registrada para a equipe do Basta. Se preferir atendimento imediato, clique no botão do WhatsApp.`,
    });
    setFormData(initialContact);
  }

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">Fale com a Gente</span>
          <h1>Contato &amp; Localização</h1>
          <p>
            Envie uma mensagem pelo formulário abaixo ou fale diretamente com a
            nossa equipe pelo WhatsApp.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container content-with-aside">
          <div className="form-card">
            <h2>Envie sua Mensagem</h2>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="contato-nome">Nome completo *</label>
                  <input
                    type="text"
                    id="contato-nome"
                    name="nome"
                    placeholder="Seu nome"
                    value={formData.nome}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contato-email">E-mail *</label>
                  <input
                    type="email"
                    id="contato-email"
                    name="email"
                    placeholder="seuemail@exemplo.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contato-telefone">Telefone / WhatsApp *</label>
                  <input
                    type="tel"
                    id="contato-telefone"
                    name="telefone"
                    placeholder="(51) 99999-0000"
                    value={formData.telefone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contato-assunto">Assunto *</label>
                  <select
                    id="contato-assunto"
                    name="assunto"
                    value={formData.assunto}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Escolha um assunto</option>
                    <option value="duvida">Dúvida sobre cardápio ou drinks</option>
                    <option value="reserva">Reservas e grupos</option>
                    <option value="evento">Eventos e confraternizações</option>
                    <option value="feedback">Elogio ou sugestão</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="contato-mensagem">Mensagem *</label>
                  <textarea
                    id="contato-mensagem"
                    name="mensagem"
                    rows="4"
                    placeholder="Escreva aqui sua mensagem para a equipe do Basta..."
                    value={formData.mensagem}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <button className="btn btn-primary" type="submit">
                    Enviar Mensagem
                  </button>
                </div>
              </div>

              {feedback && (
                <div
                  className={`form-feedback ${
                    feedback.type === "success" ? "is-success" : "is-error"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {feedback.message}
                </div>
              )}
            </form>
          </div>

          <aside className="aside-box">
            <h3>Onde Estamos</h3>
            <p>
              <strong>Endereço:</strong>
              <br />
              {siteConfig.address}
            </p>
            <p>
              <strong>Acesso:</strong>
              <br />
              Atravesse o corredor do Zanza até os fundos, com vista para a
              Praça Berta Starosta.
            </p>
            <p>
              <strong>Horário de Atendimento:</strong>
              <br />
              {siteConfig.hours}
            </p>
            <p>
              <strong>Instagram:</strong>
              <br />
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {siteConfig.instagramHandle}
              </a>
            </p>
            <a
              className="btn btn-whatsapp"
              href={getWhatsAppUrl("Olá! Gostaria de falar com o Basta.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Atendimento via WhatsApp
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
