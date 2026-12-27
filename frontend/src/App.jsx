import { BrowserRouter, Routes, Route } from "react-router-dom";
import Connexion from "./pages/Connexion";
import Inscription from "./pages/Inscription";
import Tickets from "./pages/Tickets";
import NouveauTicket from "./pages/NouveauTicket";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/nouveau" element={<NouveauTicket />} />
      </Routes>
    </BrowserRouter>
  );
}