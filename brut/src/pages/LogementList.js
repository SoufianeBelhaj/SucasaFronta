import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/logementlist.css";

const LogementList = () => {
  const [logements, setLogements] = useState([]);
  const [editingLocal, setEditingLocal] = useState(null);
  const [formData, setFormData] = useState({
    prixDeLocation: "",
    nomDeLoueur: "",
    utilisateurId: "",
  });

  useEffect(() => {
    fetchLogements();
  }, []);

  const fetchLogements = () => {
    axios
      .get("http://localhost:8080/locaux")
      .then((response) => setLogements(response.data))
      .catch((error) => console.error("❌ Erreur lors du chargement :", error));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      prixDeLocation: formData.prixDeLocation,
      nomDeLoueur: formData.nomDeLoueur,
      utilisateur: { identifiant: formData.utilisateurId || null },
    };

    if (editingLocal) {
      axios
        .put(`http://localhost:8080/locaux/${editingLocal.identifiant}`, payload)
        .then(() => {
          fetchLogements();
          resetForm();
          setEditingLocal(null);
        })
        .catch((err) => console.error("❌ Erreur lors de la mise à jour :", err));
    } else {
      axios
        .post("http://localhost:8080/locaux", payload)
        .then(() => {
          fetchLogements();
          resetForm();
        })
        .catch((err) => console.error("❌ Erreur lors de l'ajout :", err));
    }
  };

  const handleEdit = (local) => {
    setEditingLocal(local);
    setFormData({
      prixDeLocation: local.prixDeLocation,
      nomDeLoueur: local.nomDeLoueur,
      utilisateurId: local.utilisateur ? local.utilisateur.identifiant : "",
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce logement ?")) {
      axios
        .delete(`http://localhost:8080/locaux/${id}`)
        .then(() => fetchLogements())
        .catch((err) => console.error("❌ Erreur lors de la suppression :", err));
    }
  };

  const resetForm = () => {
    setFormData({
      prixDeLocation: "",
      nomDeLoueur: "",
      utilisateurId: "",
    });
  };

  return (
    <div className="crud-container">
      <h2 className="crud-title">Gestion des Logements</h2>

      <form onSubmit={handleSubmit} className="crud-form">
        <input
          type="number"
          name="prixDeLocation"
          placeholder="Prix de location"
          value={formData.prixDeLocation}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="nomDeLoueur"
          placeholder="Nom du loueur"
          value={formData.nomDeLoueur}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="utilisateurId"
          placeholder="ID utilisateur associé"
          value={formData.utilisateurId}
          onChange={handleChange}
        />

        <button type="submit" className="btn-submit">
          {editingLocal ? "Mettre à jour" : "Ajouter"}
        </button>
      </form>

      <table className="crud-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Prix de location</th>
            <th>Nom du loueur</th>
            <th>Utilisateur associé</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {logements.length > 0 ? (
            logements.map((local) => (
              <tr key={local.identifiant}>
                <td>{local.identifiant}</td>
                <td>{local.prixDeLocation}</td>
                <td>{local.nomDeLoueur}</td>
                <td>{local.utilisateur ? local.utilisateur.nomUser : "—"}</td>
                <td className="action-buttons">
                  <button className="btn-edit" onClick={() => handleEdit(local)}>
                    ✏️
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(local.identifiant)}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                Aucun logement trouvé
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LogementList;
