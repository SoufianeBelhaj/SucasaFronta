import React, { useState, useEffect } from "react";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "" });
  const [message, setMessage] = useState("");

  // Récupérer la liste des utilisateurs
  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:8080/utilisateurs");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
      setMessage("Erreur lors du chargement des utilisateurs");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Créer un nouvel utilisateur
  const handleCreateUser = async () => {
    try {
      const res = await fetch("http://localhost:8080/utilisateurs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });
      const text = await res.text();
      setMessage(text);
      setNewUser({ name: "", email: "" });
      fetchUsers();
    } catch (err) {
      console.error(err);
      setMessage("Erreur lors de la création de l'utilisateur");
    }
  };

  // Supprimer un utilisateur
  const handleDeleteUser = async (id) => {
    try {
      const res = await fetch(`http://localhost:8080/utilisateurs/${id}`, {
        method: "DELETE",
      });
      const text = await res.text();
      setMessage(text);
      fetchUsers();
    } catch (err) {
      console.error(err);
      setMessage("Erreur lors de la suppression");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>Gestion des utilisateurs</h2>
      {message && <p style={{ color: "green" }}>{message}</p>}

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Nom"
          value={newUser.name}
          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="email"
          placeholder="Email"
          value={newUser.email}
          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <button onClick={handleCreateUser} style={{ padding: "6px 12px", backgroundColor: "#0077ff", color: "white", border: "none", borderRadius: "6px" }}>
          Ajouter
        </button>
      </div>

      <h3>Liste des utilisateurs</h3>
      <ul>
        {users.map((user) => (
          <li key={user.id} style={{ marginBottom: "8px" }}>
            {user.name} ({user.email}){" "}
            <button
              onClick={() => handleDeleteUser(user.id)}
              style={{ padding: "3px 8px", backgroundColor: "red", color: "white", border: "none", borderRadius: "4px", marginLeft: "10px" }}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserManagement;

