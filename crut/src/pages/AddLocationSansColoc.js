import React, { useState } from "react";
import "../styles/addLocation.css";

function AddLocationSansColoc() {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    description: "",
    mainImage: "",
    rooms: "",
    bathroomImage: "",
    showerImage: "",
    type: "sans-coloc",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New Location Sans Coloc:", formData);
    setSubmitted(true);
    setFormData({
      title: "",
      location: "",
      price: "",
      description: "",
      mainImage: "",
      rooms: "",
      bathroomImage: "",
      showerImage: "",
      type: "sans-coloc",
    });
  };

  return (
    <div className="addlocation-container">
      <div className="addlocation-card">
        <h2>Ajouter un logement sans colocation</h2>
        {submitted && <p style={{ color: "green" }}>Le logement a été ajouté !</p>}

        <form className="addlocation-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Titre du logement"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Localisation"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Prix €/nuit"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="rooms"
            placeholder="Nombre de chambres"
            value={formData.rooms}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="mainImage"
            placeholder="URL image principale"
            value={formData.mainImage}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="bathroomImage"
            placeholder="URL image salle de bain"
            value={formData.bathroomImage}
            onChange={handleChange}
          />

          <input
            type="text"
            name="showerImage"
            placeholder="URL image douche"
            value={formData.showerImage}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <button type="submit" className="addlocation-btn">
            Ajouter le logement
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddLocationSansColoc;

