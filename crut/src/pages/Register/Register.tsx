import { Link, useNavigate } from "react-router-dom";
import "./register.css";

function Register() {
  const navigate = useNavigate();

  const handleChoice = (type) => {
    navigate(`/${type}-reg`);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Créer un compte</h2>
        <div className="auth-form">
          <button
            className="auth-btn"
            onClick={() => handleChoice("loc")}
          >
            Locataire
          </button>
          <button
            className="auth-btn"
            onClick={() => handleChoice("bail")}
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
