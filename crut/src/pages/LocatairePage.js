import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/home.css";
import LocNavbar from "../components/LocNavbar";

function LocatairePage() {
  const [locataires, setLocataires] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/utilisateurs") // endpoint pour tous les utilisateurs
      .then((response) => {
        console.log("Données utilisateurs :", response.data);
        const data = response.data;
        // filtrer seulement les locataires
        const locatairesData = Array.isArray(data)
          ? data.filter((user) => user.typeUtilisateur?.typeUtilisateur === "Locataire")
          : [];
        setLocataires(locatairesData);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Impossible de charger les locataires.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="loading-text">Chargement des locataires...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <div className="reservation-page">
      {/* Barre de navigation */}
      <LocNavbar />

      <h1>Liste des Locataires</h1>
      <table className="reservation-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Email</th>
            <th>Téléphone</th>
          </tr>
        </thead>
        <tbody>
          {locataires.length > 0 ? (
            locataires.map((user) => (
              <tr key={user.idUtilisateur}>
                <td>{user.idUtilisateur}</td>
                <td>{user.nomUtilisateur}</td>
                <td>{user.prenomUtilisateur}</td>
                <td>{user.email}</td>
                <td>{user.numTelephone}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                Aucun locataire trouvé
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default LocatairePage;

