import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/userlist.css";

const UtilisateurList = () => {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    emailUser: "",
    nomUser: "",
    prenomUser: "",
    numUser: "",
    typeUser: "",
  });

  useEffect(() => {
    fetchUtilisateurs();
  }, []);

  const fetchUtilisateurs = () => {
    axios
      .get("http://localhost:8080/utilisateurs")
      .then((res) => setUtilisateurs(res.data))
      .catch((err) => console.error("Erreur lors du chargement :", err));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      emailUser: "",
      nomUser: "",
      prenomUser: "",
      numUser: "",
      typeUser: "",
    });
    setEditingUser(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingUser) {
      // Update existing user
      axios
        .put(`http://localhost:8080/utilisateurs/${editingUser.identifiant}`, formData)
        .then((res) => {
          // Update table locally
          setUtilisateurs((prev) =>
            prev.map((user) =>
              user.identifiant === editingUser.identifiant ? res.data : user
            )
          );
          resetForm();
        })
        .catch((err) => console.error("Erreur lors de la mise à jour :", err));
    } else {
      // Add new user
      axios
        .post("http://localhost:8080/utilisateurs", formData)
        .then((res) => {
          // Add new user to table instantly
          setUtilisateurs((prev) => [...prev, res.data]);
          resetForm();
        })
        .catch((err) => console.error("Erreur lors de l'ajout :", err));
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({
      emailUser: user.emailUser,
      nomUser: user.nomUser,
      prenomUser: user.prenomUser,
      numUser: user.numUser,
      typeUser: user.typeUser,
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cet utilisateur ?")) {
      axios
        .delete(`http://localhost:8080/utilisateurs/${id}`)
        .then(() => {
          // Remove user from table instantly
          setUtilisateurs((prev) => prev.filter((user) => user.identifiant !== id));
        })
        .catch((err) => console.error("Erreur lors de la suppression :", err));
    }
  };

  return (
    <div className="crud-container">
      <h2 className="crud-title">Gestion des Utilisateurs</h2>

      <form onSubmit={handleSubmit} className="crud-form">
        <input
          type="email"
          name="emailUser"
          placeholder="Email"
          value={formData.emailUser}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="nomUser"
          placeholder="Nom"
          value={formData.nomUser}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="prenomUser"
          placeholder="Prénom"
          value={formData.prenomUser}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="numUser"
          placeholder="Numéro"
          value={formData.numUser}
          onChange={handleChange}
          required
        />
        <select
          name="typeUser"
          value={formData.typeUser}
          onChange={handleChange}
          required
        >
          <option value="">-- Type --</option>
          <option value="ADMIN">ADMIN</option>
          <option value="EMPLOYE">EMPLOYÉ</option>
        </select>

        <button type="submit" className="btn-submit">
          {editingUser ? "Mettre à jour" : "Ajouter"}
        </button>
        {editingUser && (
          <button type="button" onClick={resetForm} className="btn-cancel">
            Annuler
          </button>
        )}
      </form>

      <table className="crud-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Numéro</th>
            <th>Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {utilisateurs.length ? (
            utilisateurs.map((user) => (
              <tr key={user.identifiant}>
                <td>{user.identifiant}</td>
                <td>{user.emailUser}</td>
                <td>{user.nomUser}</td>
                <td>{user.prenomUser}</td>
                <td>{user.numUser}</td>
                <td>{user.typeUser}</td>
                <td className="action-buttons">
                  <button onClick={() => handleEdit(user)}>Modifier</button>
                  <button onClick={() => handleDelete(user.identifiant)}>Supprimer</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                Aucun utilisateur trouvé
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UtilisateurList;
