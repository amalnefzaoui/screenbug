import { useEffect, useRef, useState } from "react";
import { useNavigate, Navigate, Link } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:8080/api";

export default function NouveauTicket() {
  const [user] = useState(() => JSON.parse(localStorage.getItem("user")));
  const [projets, setProjets] = useState([]);
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [projetId, setProjetId] = useState("");
  const [video, setVideo] = useState(null);
  const [apercu, setApercu] = useState("");
  const [enCours, setEnCours] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState("");
  const recorderRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${API}/projets`)
      .then((res) => setProjets(res.data))
      .catch(() => setErreur("Impossible de charger les projets"));

    return () => {
      recorderRef.current?.stream.getTracks().forEach((t) => t.stop());
    };
  }, []);

  if (!user) return <Navigate to="/" />;

  const arreter = () => {
    if (recorderRef.current?.state === "recording") {
      recorderRef.current.stop();
    }
  };

  const demarrer = async () => {
    setErreur("");
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });
      const morceaux = [];
      const recorder = new MediaRecorder(stream);

      recorder.ondataavailable = (e) => morceaux.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(morceaux, { type: "video/webm" });
        setVideo(blob);
        setApercu(URL.createObjectURL(blob));
        setEnCours(false);
        stream.getTracks().forEach((t) => t.stop());
      };
      stream.getVideoTracks()[0].onended = arreter;

      recorderRef.current = recorder;
      recorder.start();
      setVideo(null);
      setApercu("");
      setEnCours(true);
    } catch {
      setErreur("Enregistrement annulé ou refusé");
    }
  };

  const envoyer = async (e) => {
    e.preventDefault();
    setErreur("");
    setEnvoi(true);
    const data = new FormData();
    data.append("titre", titre);
    data.append("description", description);
    data.append("projetId", projetId);
    data.append("auteurId", user.id);
    if (video) {
      data.append("video", video, `enregistrement-${Date.now()}.webm`);
    }
    try {
      await axios.post(`${API}/tickets`, data);
      navigate("/tickets");
    } catch {
      setErreur("Envoi impossible");
      setEnvoi(false);
    }
  };

  return (
    <form className="carte large" onSubmit={envoyer}>
      <h1>Nouveau ticket</h1>
      <input placeholder="Titre" value={titre}
        onChange={(e) => setTitre(e.target.value)} required />
      <textarea placeholder="Description" rows="4" value={description}
        onChange={(e) => setDescription(e.target.value)} required />
      <select value={projetId}
        onChange={(e) => setProjetId(e.target.value)} required>
        <option value="">Choisir un projet</option>
        {projets.map((p) => (
          <option key={p.id} value={p.id}>{p.nom}</option>
        ))}
      </select>

      {enCours ? (
        <button type="button" onClick={arreter}>Arrêter l'enregistrement</button>
      ) : (
        <button type="button" onClick={demarrer}>Enregistrer l'écran</button>
      )}
      {apercu && <video controls src={apercu} />}

      <button type="submit" disabled={enCours || envoi}>
        {envoi ? "Envoi..." : "Envoyer le ticket"}
      </button>
      {erreur && <p className="erreur">{erreur}</p>}
      <Link to="/tickets">Retour aux tickets</Link>
    </form>
  );
}