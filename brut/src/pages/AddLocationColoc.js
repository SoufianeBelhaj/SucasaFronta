import React, { useState } from "react";
import axios from "axios";
import "../styles/addLocation.css";

function AddLocationColoc() {
  const [formData, setFormData] = useState({
    nomLocal: "",
    adresseLocal: "",
    prixLocal: "",
    descriptionLocal: "",
    typeLocal: "coloc", // valeur par défaut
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
      console.log("📤 Envoi du local :", formData);
      await axios.post("http://localhost:8080/locaux", formData);
      setSubmitted(true);
      setFormData({
        nomLocal: "",
        adresseLocal: "",
        prixLocal: "",
        descriptionLocal: "",
        typeLocal: "coloc",
      });
    } catch (error) {
      console.error("❌ Erreur lors de l’ajout du local :", error);
    }
  };

  return (
    <div className="addlocation-container">
      <div className="addlocation-card">
        <h2>Ajouter un local (colocation)</h2>
        {submitted && (
          <p style={{ color: "green" }}>✅ Le local a été ajouté avec succès !</p>
        )}
        <form className="addlocation-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="nomLocal"
            placeholder="Nom du local"
            value={formData.nomLocal}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="adresseLocal"
            placeholder="Adresse"
            value={formData.adresseLocal}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="prixLocal"
            placeholder="Prix (€)"
            value={formData.prixLocal}
            onChange={handleChange}
            required
          />
          <textarea
            name="descriptionLocal"
            placeholder="Description"
            value={formData.descriptionLocal}
            onChange={handleChange}
            required
          />
          <select
            name="typeLocal"
            value={formData.typeLocal}
            onChange={handleChange}
          >
            <option value="coloc">Colocation</option>
            <option value="bureau">Bureau</option>
            <option value="magasin">Magasin</option>
          </select>
          <button type="submit" className="addlocation-btn">
            Ajouter
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddLocationColoc;
