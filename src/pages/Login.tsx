import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { authService } from "../api/AuthService";
import "./styles/login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const user = await authService.login({ email, password });

      console.log("Login response:", user);

      if (!user || typeof user !== "object") {
        setError("Réponse inattendue du serveur.");
        return;
      }

      // Save user session
      localStorage.setItem("user", JSON.stringify(user));

      // Normalize role safely (can be null / unknown)
      const rawRole = user.role ? String(user.role) : "";
      const role = rawRole.trim().toLowerCase();

      // Navigate normally regardless of role
      // Role-based routing can be added later
      navigate("/");
    } catch (err: any) {
      console.error("Login error:", err);

      if (err.response) {
        const status = err.response.status;
        const errorData = err.response.data;

        const serverMsg =
            typeof errorData === "string"
                ? errorData
                : errorData?.message || errorData?.error || "";

        if (status === 401) {
          setError(serverMsg || "Email ou mot de passe incorrect.");
        } else if (status === 500) {
          setError(serverMsg || "Erreur serveur. Veuillez réessayer.");
        } else {
          setError(serverMsg || `Erreur serveur (${status}).`);
        }
      } else if (err.request) {
        setError("Impossible de contacter le serveur. Vérifiez que le backend tourne sur :8080.");
      } else {
        setError("Une erreur est survenue.");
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
