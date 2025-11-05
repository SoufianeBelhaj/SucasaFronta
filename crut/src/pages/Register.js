import React from "react";
import "../styles/auth.css";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const handleChoice = (type) => {
    navigate(`/register-${type}`);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Créer un compte</h2>
        <div className="auth-form">
          <button
            className="auth-btn"
            onClick={() => handleChoice("locataire")}
          >
            Locataire
          </button>
          <button
            className="auth-btn"
            onClick={() => handleChoice("bailleur")}
          >
             Bailleur
          </button>
        </div>
        <div className="auth-footer">
          Déjà inscrit ? <Link to="/login">Connectez-vous</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
