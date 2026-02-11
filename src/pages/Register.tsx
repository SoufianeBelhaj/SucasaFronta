import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import styles from "./styles/register.module.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nomUtilisateur: "",
    prenomUtilisateur: "",
    numTelephone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nomUtilisateur: formData.nomUtilisateur,
          prenomUtilisateur: formData.prenomUtilisateur,
          numTelephone: formData.numTelephone || null,
          email: formData.email,
          password: formData.password,
          // typeUtilisateur intentionally NOT sent
        }),
      });

      if (res.ok) {
        alert("Inscription réussie ! Vous pouvez maintenant vous connecter.");
        navigate("/login");
      } else {
        const errorData = await res.json().catch(() => null);
        const serverMsg =
            errorData?.message ||
            errorData?.error ||
            "Erreur lors de l'inscription.";

        if (res.status === 409) {
          setError(serverMsg || "Cet email est déjà utilisé.");
        } else {
          setError(serverMsg);
        }
      }
    } catch (err) {
      setError("Impossible de contacter le serveur.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
      <>
        <Navbar user={undefined} items={[]} />
        <div className={styles.container}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <h2>Inscription</h2>

            {error && <p className={styles.errorMessage}>{error}</p>}

            <label>
              Nom:
              <input
                  type="text"
                  name="nomUtilisateur"
                  value={formData.nomUtilisateur}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
              />
            </label>

            <label>
              Prénom:
              <input
                  type="text"
                  name="prenomUtilisateur"
                  value={formData.prenomUtilisateur}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
              />
            </label>

            <label>
              Téléphone:
              <input
                  type="tel"
                  name="numTelephone"
                  value={formData.numTelephone}
                  onChange={handleChange}
                  placeholder="Optionnel"
                  disabled={isLoading}
              />
            </label>

            <label>
              Email:
              <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
              />
            </label>

            <label>
              Mot de passe:
              <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
              />
            </label>

            <label>
              Confirmer le mot de passe:
              <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
              />
            </label>

            <button type="submit" disabled={isLoading}>
              {isLoading ? "Inscription en cours..." : "S'inscrire"}
            </button>
          </form>
        </div>
      </>
  );
};

export default Register;
