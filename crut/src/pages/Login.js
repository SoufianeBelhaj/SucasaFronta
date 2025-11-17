import React, { useState } from "react";
import axios from "axios";
import "../styles/auth.css";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            // Call your backend login endpoint
            const response = await axios.post("http://localhost:8080/api/auth/login", { email, password });

            if (response.status === 200) {
                const user = response.data;

                // Save user info in localStorage
                localStorage.setItem("user", JSON.stringify(user));

                // Redirect depending on typeUtilisateur
                if (user.typeUtilisateur?.typeUtilisateur === "Bailleur") {
                    navigate("/bailpage"); // or "/bailpage"
                } else if (user.typeUtilisateur?.typeUtilisateur === "Locataire") {
                    navigate("/locpage"); // or "/locpage"
                } else {
                    setError("Type d'utilisateur non reconnu.");
                }
            }
        } catch (err) {
            console.error("Erreur de connexion :", err);
            setError("Email ou mot de passe incorrect.");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Connexion</h2>
                <form onSubmit={handleSubmit} className="auth-form">
                    <input
                        type="email"
                        placeholder="Adresse e-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Mot de passe"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="auth-btn">
                        Se connecter
                    </button>
                </form>
                {error && <p className="error-message">{error}</p>}
                <div className="auth-footer">
                    Pas encore de compte ? <Link to="/register">Inscrivez-vous</Link>
                </div>
            </div>
        </div>
    );
}

export default Login;
