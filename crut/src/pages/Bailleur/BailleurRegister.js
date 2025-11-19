import React, { useState } from "react";
import axios from "axios";
import "../../styles/auth.css";

function BailleurRegister() {
  const [formData, setFormData] = useState({
    nomUtilisateur: "",
    prenomUtilisateur: "",
    numTelephone: "",
    email: "",
    password: "",
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Payload matching UtilisateurController expectations
    const payload = {
      nomUtilisateur: formData.nomUtilisateur,
      prenomUtilisateur: formData.prenomUtilisateur,
      numTelephone: formData.numTelephone,
      email: formData.email,
      password: formData.password,
      typeUtilisateur: {
        idType: 1, // Bailleur type
        typeUtilisateur: "BAILLEUR"
      }
    };

    try {
      const response = await axios.post(
        "http://localhost:8080/api/utilisateurs", 
        payload
      );
      
      console.log("Inscription réussie:", response.data);
      setSubmitted(true);
      setError("");
      setLoading(false);
    } catch (err) {
      console.error("Erreur d'inscription:", err);
      setLoading(false);
      
      // Handle different error types
      if (err.response) {
        if (err.response.status === 409) {
          setError("Cet email est déjà utilisé.");
        } else if (err.response.status === 400) {
          setError("Données invalides. Veuillez vérifier vos informations.");
        } else {
          setError("Une erreur est survenue lors de l'inscription.");
        }
      } else if (err.request) {
        setError("Impossible de contacter le serveur. Vérifiez votre connexion.");
      } else {
        setError("Une erreur est survenue lors de l'inscription.");
      }
    }
  };

  if (submitted) {
    return (
      <div className="auth-container">
        <div className="auth-card success-card">
          <div className="success-icon">✓</div>
          <h2>Inscription réussie !</h2>
          <p>Votre compte bailleur a été créé avec succès.</p>
          <p className="success-subtext">
            Vous pouvez maintenant vous connecter avec votre email et mot de passe.
          </p>
          <div className="auth-actions">
            <a href="/bailleur/login" className="auth-btn">
              Se connecter
            </a>
            <a href="/" className="link-secondary">
              Retour à l'accueil
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Inscription - Bailleur</h2>
          <p>Créez votre compte propriétaire</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nomUtilisateur">Nom</label>
            <input
              id="nomUtilisateur"
              type="text"
              name="nomUtilisateur"
              placeholder="Entrez votre nom"
              value={formData.nomUtilisateur}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="prenomUtilisateur">Prénom</label>
            <input
              id="prenomUtilisateur"
              type="text"
              name="prenomUtilisateur"
              placeholder="Entrez votre prénom"
              value={formData.prenomUtilisateur}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="numTelephone">Numéro de téléphone</label>
            <input
              id="numTelephone"
              type="tel"
              name="numTelephone"
              placeholder="+212 6XX XXX XXX"
              value={formData.numTelephone}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="exemple@email.com"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="Min. 6 caractères"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              disabled={loading}
            />
          </div>

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          <button 
            type="submit" 
            className="auth-btn"
            disabled={loading}
          >
            {loading ? "Inscription en cours..." : "S'inscrire"}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Déjà inscrit ?{" "}
            <a href="/login" className="link">
              Se connecter
            </a>
          </p>
          <p>
            Vous êtes locataire ?{" "}
            <a href="/loc-reg" className="link">
              S'inscrire comme locataire
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default BailleurRegister;
