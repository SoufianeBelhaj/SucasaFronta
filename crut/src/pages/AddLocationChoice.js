import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/addLocation.css";

function AddLocationChoice() {
  const navigate = useNavigate();

  return (
    <div className="addlocation-container">
      <div className="addlocation-card" style={{ textAlign: "center" }}>
        <h2>Choisir le type de logement</h2>
        <p>Veuillez sélectionner le type de logement à ajouter :</p>
        <div style={{ display: "flex", justifyContent: "space-around", marginTop: "30px" }}>
          <button
            className="addlocation-btn"
            onClick={() => navigate("/add-location-famille")}
          >
            Location Avec Famille
          </button>
          <button
            className="addlocation-btn"
            onClick={() => navigate("/add-location-sans-coloc")}
          >
	   Location Sans Coloc
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddLocationChoice;

