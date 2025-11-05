import React, { useState } from "react";
import axios from "axios";
import "../styles/addLocation.css";

function AddLocationSansColoc() {
  const [formData, setFormData] = useState({
    prixResvLogement: "",
    nomBailleur: "",
    surfaceDeLogement: "",
    nombreDeChambres: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Envoi de la location sans coloc :", formData);

      await axios.post("http://localhost:8080/locations-sans-coloc", formData);

      setSubmitted(true);

      // Réinitialiser le formulaire
      setFormData({
        prixResvLogement: "",
        nomBailleur: "",
        surfaceDeLogement: "",
        nombreDeChambres: "",
      });

      // Masquer le message après 3 secondes
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error("Erreur lors de l'ajout de la location :", error);
      alert("Erreur lors de l'ajout de la location");
    }
  };

  return (
    <div className="addlocation-container">
      <div className="addlocation-card">
        <h2>Ajouter une location sans colocation</h2>

        {submitted && (
          <p style={{ color: "green" }}>La location a été ajoutée avec succès !</p>
        )}

        <form className="addlocation-form" onSubmit={handleSubmit}>
          <input
            type="number"
            name="prixResvLogement"
            placeholder="Prix de réservation (€)"
            value={formData.prixResvLogement}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
          />

          <input
            type="text"
            name="nomBailleur"
            placeholder="Nom du bailleur"
            value={formData.nomBailleur}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="surfaceDeLogement"
            placeholder="Surface (m²)"
            value={formData.surfaceDeLogement}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
          />

          <input
            type="number"
            name="nombreDeChambres"
            placeholder="Nombre de chambres"
            value={formData.nombreDeChambres}
            onChange={handleChange}
            required
            min="0"
          />

          <button type="submit" className="addlocation-btn">
            Ajouter la location
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddLocationSansColoc;
