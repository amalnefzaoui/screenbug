import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function Inscription() {
  const [form, setForm] = useState({
    nom: "",
    email: "",
    motDePasse: "",
    role: "UTILISATEUR",
  });
  const [erreur, setErreur] = useState("");
  const navigate = useNavigate();

  const changer = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const inscrire = async (e) => {
    e.preventDefault();
    setErreur("");
    try {
      await axios.post("http://localhost:8080/api/users/inscription", form);
      navigate("/");
    } catch {
      setErreur("Inscription impossible (email déjà utilisé ?)");
    }
  };

  return (
    <form className="carte" onSubmit={inscrire}>
      <h1>Inscription</h1>
      <input name="nom" placeholder="Nom" value={form.nom}
        onChange={changer} required />
      <input name="email" type="email" placeholder="Email" value={form.email}
        onChange={changer} required />
      <input name="motDePasse" type="password" placeholder="Mot de passe"
        value={form.motDePasse} onChange={changer} required />
      <select name="role" value={form.role} onChange={changer}>
        <option value="UTILISATEUR">Utilisateur</option>
        <option value="DEVELOPPEUR">Développeur</option>
      </select>
      <button type="submit">S'inscrire</button>
      {erreur && <p className="erreur">{erreur}</p>}
      <Link to="/">J'ai déjà un compte</Link>
    </form>
  );
}