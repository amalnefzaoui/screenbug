import { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";

const API = "http://localhost:8080/api/tickets";
const STATUTS = ["NOUVEAU", "EN_COURS", "RESOLU"];
const LIBELLES = { NOUVEAU: "Nouveau", EN_COURS: "En cours", RESOLU: "Résolu" };

export default function Dashboard() {
  const [user] = useState(() => JSON.parse(localStorage.getItem("user")));
  const [tickets, setTickets] = useState([]);
  const [filtre, setFiltre] = useState("TOUS");
  const [solutions, setSolutions] = useState({});
  const [erreurs, setErreurs] = useState({});
  const [erreurListe, setErreurListe] = useState("");

  useEffect(() => {
    axios
      .get(API)
      .then((res) => setTickets(res.data))
      .catch(() => setErreurListe("Impossible de charger les tickets"));
  }, []);

  if (!user) return <Navigate to="/" />;
  if (user.role === "UTILISATEUR") return <Navigate to="/tickets" />;

  const signaler = (id, message) =>
    setErreurs((e) => ({ ...e, [id]: message }));

  const changer = async (id, statut) => {
    signaler(id, "");
    const solution = solutions[id]?.trim();
    if (statut === "RESOLU" && !solution) {
      signaler(id, "Écris la solution avant de résoudre le ticket");
      return;
    }
    try {
      const res = await axios.put(`${API}/${id}/statut`, null, {
        params: { statut, developpeurId: user.id, solution },
      });
      setTickets((liste) => liste.map((t) => (t.id === id ? res.data : t)));
    } catch {
      signaler(id, "Modification impossible");
    }
  };

  const visibles =
    filtre === "TOUS" ? tickets : tickets.filter((t) => t.statut === filtre);

  return (
    <div className="page">
      <header className="entete">
        <h1>Dashboard développeur</h1>
        <Link to="/tickets">Retour aux tickets</Link>
      </header>

      <div className="stats">
        <button className={filtre === "TOUS" ? "actif" : ""}
          onClick={() => setFiltre("TOUS")}>
          Tous ({tickets.length})
        </button>
        {STATUTS.map((s) => (
          <button key={s} className={filtre === s ? "actif" : ""}
            onClick={() => setFiltre(s)}>
            {LIBELLES[s]} ({tickets.filter((t) => t.statut === s).length})
          </button>
        ))}
      </div>

      {erreurListe && <p className="erreur">{erreurListe}</p>}
      {visibles.length === 0 && <p>Aucun ticket.</p>}

      {visibles.map((t) => (
        <article className="ticket" key={t.id}>
          <div className="entete">
            <h2>{t.titre}</h2>
            <span className="statut">{LIBELLES[t.statut]}</span>
          </div>
          <p>{t.description}</p>
          <small>
            Projet : {t.projet?.nom ?? "-"} | Auteur : {t.auteur?.nom ?? "-"} |
            Développeur : {t.developpeur?.nom ?? "-"}
          </small>
          {t.videoPath && (
            <video controls
              src={`${API}/video/${encodeURIComponent(t.videoPath.split(/[\\/]/).pop())}`} />
          )}

          {t.statut === "RESOLU" ? (
            <p><b>Solution :</b> {t.solution}</p>
          ) : (
            <div className="actions">
              <textarea rows="2" placeholder="Solution"
                value={solutions[t.id] ?? ""}
                onChange={(e) =>
                  setSolutions({ ...solutions, [t.id]: e.target.value })
                } />
              {t.statut === "NOUVEAU" && (
                <button onClick={() => changer(t.id, "EN_COURS")}>
                  Prendre en charge
                </button>
              )}
              <button onClick={() => changer(t.id, "RESOLU")}>
                Marquer résolu
              </button>
              {erreurs[t.id] && <p className="erreur">{erreurs[t.id]}</p>}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}