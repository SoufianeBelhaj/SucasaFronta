import React, { useState } from "react";
import axios from "axios";
import "../styles/auth.css";

function RegisterLocataire() {
  const [formData, setFormData] = useState({
    nomLocataire: "",
    prenomLocataire: "",
    numTelephone: "",
    email: "",
    password: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/locataires", formData);
      setSubmitted(true);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de l'inscription.");
    }
  };

  if (submitted) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h2>Inscription réussie</h2>
          <p>Votre compte locataire a été créé avec succès.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Inscription - Locataire</h2>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="nomLocataire"
            placeholder="Nom"
            value={formData.nomLocataire}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="prenomLocataire"
            placeholder="Prénom"
            value={formData.prenomLocataire}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="numTelephone"
            placeholder="Téléphone"
            value={formData.numTelephone}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit" className="auth-btn">
            S'inscrire
          </button>
          {error && <p className="error-message">{error}</p>}
        </form>
      </div>
    </div>
  );
}

export default RegisterLocataire;
