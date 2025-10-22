import React, { useState, useEffect } from "react";

function LocalManagement() {
  const [locals, setLocals] = useState([]);
  const [newLocal, setNewLocal] = useState({
    title: "",
    location: "",
    price: "",
    description: "",
    type_local: "",
    disponibilite: true
  });
  const [message, setMessage] = useState("");
  const [editLocalId, setEditLocalId] = useState(null);

  // Récupérer la liste des locaux
  const fetchLocals = async () => {
    try {
      const res = await fetch("http://localhost:8080/locals");
      const data = await res.json();
      setLocals(data);
    } catch (err) {
      console.error(err);
      setMessage("Erreur lors du chargement des locaux");
    }
  };

  useEffect(() => {
    fetchLocals();
  }, []);

  // Créer ou mettre à jour un local
  const handleSaveLocal = async () => {
    try {
      const url = editLocalId
        ? `http://localhost:8080/locals/${editLocalId}`
        : "http://localhost:8080/locals";
      const method = editLocalId ? "PUT" : "POST";

      const res = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newLocal),
      });

      const text = await res.text();
      setMessage(text);
      setNewLocal({ title: "", location: "", price: "", description: "", type_local: "", disponibilite: true });
      setEditLocalId(null);
      fetchLocals();
    } catch (err) {
      console.error(err);
      setMessage("Erreur lors de l'enregistrement du local");
    }
  };

  // Supprimer un local
  const handleDeleteLocal = async (id) => {
    try {
      const res = await fetch(`http://localhost:8080/locals/${id}`, {
        method: "DELETE",
      });
      const text = await res.text();
      setMessage(text);
      fetchLocals();
    } catch (err) {
      console.error(err);
      setMessage("Erreur lors de la suppression");
    }
  };

  // Préparer le formulaire pour l'édition
  const handleEditLocal = (local) => {
    setNewLocal(local);
    setEditLocalId(local.id_local);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "auto" }}>
      <h2>Gestion des locaux</h2>
      {message && <p style={{ color: "green" }}>{message}</p>}

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Titre"
          value={newLocal.title}
          onChange={(e) => setNewLocal({ ...newLocal, title: e.target.value })}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="text"
          placeholder="Localisation"
          value={newLocal.location}
          onChange={(e) => setNewLocal({ ...newLocal, location: e.target.value })}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="number"
          placeholder="Prix €/nuit"
          value={newLocal.price}
          onChange={(e) => setNewLocal({ ...newLocal, price: e.target.value })}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="text"
          placeholder="Type de local"
          value={newLocal.type_local}
          onChange={(e) => setNewLocal({ ...newLocal, type_local: e.target.value })}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <button
          onClick={handleSaveLocal}
          style={{ padding: "6px 12px", backgroundColor: "#0077ff", color: "white", border: "none", borderRadius: "6px" }}
        >
          {editLocalId ? "Mettre à jour" : "Ajouter"}
        </button>
      </div>

      <textarea
        placeholder="Description"
        value={newLocal.description}
        onChange={(e) => setNewLocal({ ...newLocal, description: e.target.value })}
        style={{ width: "100%", marginBottom: "20px", padding: "8px" }}
      />

      <h3>Liste des locaux</h3>
      <ul>
        {locals.map((local) => (
          <li key={local.id_local} style={{ marginBottom: "10px" }}>
            <strong>{local.title}</strong> ({local.location}) - {local.price} €/nuit
            <button
              onClick={() => handleEditLocal(local)}
              style={{ padding: "3px 8px", backgroundColor: "#ffc107", color: "white", border: "none", borderRadius: "4px", marginLeft: "10px" }}
            >
              Éditer
            </button>
            <button
              onClick={() => handleDeleteLocal(local.id_local)}
              style={{ padding: "3px 8px", backgroundColor: "red", color: "white", border: "none", borderRadius: "4px", marginLeft: "5px" }}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LocalManagement;
