import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import "../styles/login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        { email, password },
        { headers: { "Content-Type": "application/json" }, timeout: 10000 }
      );

      console.log("Login response (raw):", response);
      console.log("Login response.data:", response.data);

      const user = response.data;

      // Basic validation of returned object
      if (!user || typeof user !== "object") {
        setError("Réponse inattendue du serveur.");
        return;
      }

      // Save user in localStorage for session management
      localStorage.setItem("user", JSON.stringify(user));

      // Normalize role (defensive)
      const rawRole = (user.role || "").toString();
      const role = rawRole.trim().toLowerCase();

      // Accept multiple forms (e.g. "bailleur", "Bailleur", "BAILLEUR", "locataire", etc.)
      if (role.includes("bail")) {
        navigate("/bail-sess");
        return;
      }
      if (role.includes("locat")) {
        navigate("/loc-sess");
        return;
      }

      // Backend may send "Unknown" when TypeUtilisateur is null — handle it
      if (role === "unknown" || role === "") {
        // Option A: redirect to a generic dashboard / ask the user to contact admin
        // navigate("/dashboard");
        setError("Type d'utilisateur non défini. Contactez l'administrateur.");
        return;
      }

      // If not matched above, show role for debugging
      setError(`Type d'utilisateur non reconnu: "${user.role}"`);

    } catch (err) {
      console.error("Login error:", err);

      if (err.response) {
        // The server responded with a status code outside 2xx
        console.log("Error response data:", err.response.data);
        const serverMsg = err.response.data?.message || err.response.data?.error || null;

        if (err.response.status === 401) {
          setError(serverMsg || "Email ou mot de passe incorrect.");
        } else if (err.response.status === 409) {
          setError(serverMsg || "Conflit lors de la requête.");
        } else {
          setError(serverMsg || `Erreur serveur (${err.response.status}).`);
        }
      } else if (err.request) {
        // Request was made but no response
        setError("Aucune réponse du serveur. Vérifiez que le backend tourne sur :8080.");
      } else {
        // Something else happened
        setError("Erreur lors de la requête. " + (err.message || ""));
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Connexion</h2>

        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="email"
            placeholder="Adresse e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
          />

          <div className="password-container">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="password-toggle-btn"
              disabled={isLoading}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button type="submit" className="auth-btn" disabled={isLoading}>
            {isLoading ? "Connexion en cours..." : "Se connecter"}
          </button>
        </form>

        <div className="auth-footer">
          Pas encore de compte ? <Link to="/register">Inscrivez-vous</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
