import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage";
import CardapioPage from "./pages/CardapioPage";
import DrinksPage from "./pages/DrinksPage";
import SobrePage from "./pages/SobrePage";
import GaleriaPage from "./pages/GaleriaPage";
import ReservasPage from "./pages/ReservasPage";
import EventosPage from "./pages/EventosPage";
import ContatoPage from "./pages/ContatoPage";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cardapio" element={<CardapioPage />} />
          <Route path="/drinks" element={<DrinksPage />} />
          <Route path="/sobre" element={<SobrePage />} />
          <Route path="/galeria" element={<GaleriaPage />} />
          <Route path="/reservas" element={<ReservasPage />} />
          <Route path="/eventos" element={<EventosPage />} />
          <Route path="/contato" element={<ContatoPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </>
  );
}
