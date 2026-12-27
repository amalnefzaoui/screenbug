import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function Connexion() {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");
  const navigate = useNavigate();

  const connecter = async (e) => {
    e.preventDefault();
    setErreur("");
    try {
      const res = await axios.post("http://localhost:8080/api/users/connexion", {
        email,
        motDePasse,
      });
      const { id, nom, role } = res.data;
      localStorage.setItem("user", JSON.stringify({ id, nom, role }));
      navigate("/tickets");
    } catch (err) {
      setErreur(
        err.response?.status === 401
          ? "Email ou mot de passe incorrect"
          : "Serveur injoignable"
      );
    }
  };

  return (
    <form className="carte" onSubmit={connecter}>
      <h1>ScreenBug</h1>
      <input type="email" placeholder="Email" value={email}
        onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Mot de passe" value={motDePasse}
        onChange={(e) => setMotDePasse(e.target.value)} required />
      <button type="submit">Se connecter</button>
      {erreur && <p className="erreur">{erreur}</p>}
      <Link to="/inscription">Créer un compte</Link>
    </form>
  );
}