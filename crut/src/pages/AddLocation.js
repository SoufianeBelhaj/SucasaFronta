import React, { useState } from "react";
import "../styles/addLocation.css";

function AddLocation() {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    description: "",
    image: "",
    type: "sans-coloc", // valeur par défaut
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New Location:", formData);
    setSubmitted(true);
    setFormData({
      title: "",
      location: "",
      price: "",
      description: "",
      image: "",
      type: "sans-coloc",
    });
  };

  return (
    <div className="addlocation-container">
      <div className="addlocation-card">
        <h2>Ajouter un logement</h2>
        {submitted && <p style={{ color: "green" }}>Le logement a été ajouté !</p>}
        <form className="addlocation-form" onSubmit={handleSubmit}>
          <label>
            Type de logement :
            <select name="type" value={formData.type} onChange={handleChange} required>
              <option value="sans-coloc">Location Sans coloc</option>
              <option value="coloc">Location Avec Famille</option>
            </select>
          </label>

          <input type="text" name="title" placeholder="Titre" value={formData.title} onChange={handleChange} required />
          <input type="text" name="location" placeholder="Localisation" value={formData.location} onChange={handleChange} required />
          <input type="number" name="price" placeholder="Prix €/nuit" value={formData.price} onChange={handleChange} required />
          <input type="text" name="image" placeholder="URL de l'image" value={formData.image} onChange={handleChange} required />
          <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} required />

          <button type="submit" className="addlocation-btn">Ajouter</button>
        </form>
      </div>
    </div>
  );
}

export default AddLocation;
