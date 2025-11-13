import React, { useState } from "react";
import axios from "axios";
import "../styles/auth.css";

function RegisterBailleur() {
  const [formData, setFormData] = useState({
    nomBailleur: "",
    prenomBailleur: "",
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
      await axios.post("http://localhost:8080/bailleurs", formData);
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
          <p>Votre compte bailleur a été créé avec succès.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Inscription - Bailleur</h2>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="nomBailleur"
            placeholder="Nom"
            value={formData.nomBailleur}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="prenomBailleur"
            placeholder="Prénom"
            value={formData.prenomBailleur}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="numTelephone"
            placeholder="Numéro de téléphone"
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

export default RegisterBailleur;
