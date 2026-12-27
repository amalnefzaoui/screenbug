import { useEffect, useState } from "react";
import { useNavigate, Navigate, Link } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:8080/api/tickets";

export default function Tickets() {
  const [user] = useState(() => JSON.parse(localStorage.getItem("user")));
  const [tickets, setTickets] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    const url = user.role === "UTILISATEUR" ? `${API}/auteur/${user.id}` : API;
    axios
      .get(url)
      .then((res) => setTickets(res.data))
      .catch(() => setErreur("Impossible de charger les tickets"))
      .finally(() => setChargement(false));
  }, [user]);

  if (!user) return <Navigate to="/" />;

  const deconnecter = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const supprimer = async (id) => {
    if (!window.confirm("Supprimer ce ticket et sa vidéo ?")) return;
    setErreur("");
    try {
      await axios.delete(`${API}/${id}`);
      setTickets((liste) => liste.filter((t) => t.id !== id));
    } catch {
      setErreur("Suppression impossible");
      window.alert("Suppression impossible");
    }
  };

  return (
    <div className="page">
      <header className="entete">
        <h1>Liste des tickets</h1>
        <div>
          <span>{user.nom} </span>
          <button onClick={deconnecter}>Déconnexion</button>
        </div>
      </header>

      <Link to="/nouveau">+ Nouveau ticket</Link>
      {user.role !== "UTILISATEUR" && (
        <> | <Link to="/dashboard">Dashboard</Link></>
      )}

      {chargement && <p>Chargement...</p>}
      {erreur && <p className="erreur">{erreur}</p>}
      {!chargement && !erreur && tickets.length === 0 && <p>Aucun ticket.</p>}

      {tickets.map((t) => (
        <article className="ticket" key={t.id}>
          <div className="entete">
            <h2>{t.titre}</h2>
            <span className="statut">{t.statut}</span>
          </div>
          <p>{t.description}</p>
          <small>
            Projet : {t.projet?.nom ?? "-"} | Auteur : {t.auteur?.nom ?? "-"}
          </small>
          {t.videoPath && (
            <video controls
              src={`${API}/video/${encodeURIComponent(t.videoPath.split(/[\\/]/).pop())}`} />
          )}
          {t.solution && <p><b>Solution :</b> {t.solution}</p>}
          <button style={{ background: "#dc2626", marginTop: 12 }}
            onClick={() => supprimer(t.id)}>
            Supprimer
          </button>
        </article>
      ))}
    </div>
  );
}