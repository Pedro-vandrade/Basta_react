import { useState } from "react";
import { getWhatsAppUrl } from "../data/siteConfig";

const initialReservation = {
  nome: "",
  email: "",
  whatsapp: "",
  pessoas: "",
  data: "",
  horario: "",
  observacoes: "",
};

export default function ReservasPage() {
  const [formData, setFormData] = useState(initialReservation);
  const [feedback, setFeedback] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const { nome, email, whatsapp, pessoas, data, horario } = formData;

    if (!nome.trim() || !email.trim() || !whatsapp.trim() || !pessoas || !data || !horario) {
      setFeedback({
        type: "error",
        message: "Por favor, preencha todos os campos obrigatórios corretamente.",
      });
      return;
    }

    setFeedback({
      type: "success",
      message: `Solicitação de reserva registrada para ${nome} (${pessoas} pessoa(s), ${data} às ${horario}). Nossa equipe confirma via WhatsApp!`,
    });
    setFormData(initialReservation);
  }

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">Garanta seu Lugar</span>
          <h1>Reservas de Mesa</h1>
          <p>
            Escolha entre o salão interno ou as mesas voltadas para a Praça
            Berta Starosta para o seu happy hour ou jantar.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container content-with-aside">
          <div className="form-card">
            <h2>Solicitar Reserva</h2>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid form-grid--2">
                <div className="form-group">
                  <label htmlFor="res-nome">Nome completo *</label>
                  <input
                    type="text"
                    id="res-nome"
                    name="nome"
                    placeholder="Seu nome"
                    value={formData.nome}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="res-email">E-mail *</label>
                  <input
                    type="email"
                    id="res-email"
                    name="email"
                    placeholder="voce@exemplo.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="res-whats">WhatsApp *</label>
                  <input
                    type="tel"
                    id="res-whats"
                    name="whatsapp"
                    placeholder="(51) 99999-0000"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="res-pessoas">Número de pessoas *</label>
                  <select
                    id="res-pessoas"
                    name="pessoas"
                    value={formData.pessoas}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecione</option>
                    <option value="2">2 pessoas</option>
                    <option value="3 a 4">3 a 4 pessoas</option>
                    <option value="5 a 6">5 a 6 pessoas</option>
                    <option value="8+">8 ou mais pessoas</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="res-data">Data desejada *</label>
                  <input
                    type="date"
                    id="res-data"
                    name="data"
                    value={formData.data}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="res-horario">Horário *</label>
                  <select
                    id="res-horario"
                    name="horario"
                    value={formData.horario}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecione</option>
                    <option value="18:30">18h30</option>
                    <option value="19:30">19h30</option>
                    <option value="20:30">20h30</option>
                    <option value="21:30">21h30</option>
                  </select>
                </div>
              </div>

              <div className="form-group mt-1">
                <label htmlFor="res-obs">
                  Observações (preferência pela praça, aniversário, restrição
                  alimentar)
                </label>
                <textarea
                  id="res-obs"
                  name="observacoes"
                  rows="3"
                  placeholder="Conte se há alguma preferência para a sua mesa"
                  value={formData.observacoes}
                  onChange={handleChange}
                />
              </div>

              <div className="mt-125">
                <button className="btn btn-primary" type="submit">
                  Enviar Solicitação
                </button>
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
            <h3>Regras de Reserva</h3>
            <p>
              <strong>Tolerância:</strong> mantemos a mesa reservada por até 20
              minutos após o horário combinado.
            </p>
            <p>
              <strong>Funcionamento:</strong> terça a sábado, das 18h30 às
              00h00.
            </p>
            <p>
              <strong>Para hoje?</strong> Se a reserva for para o mesmo dia,
              recomendamos confirmar direto no WhatsApp.
            </p>
            <a
              className="btn btn-whatsapp"
              href={getWhatsAppUrl("Olá! Quero confirmar uma reserva no Basta.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Confirmar via WhatsApp
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
