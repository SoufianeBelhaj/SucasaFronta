import React, { useEffect, useState } from "react";

const BailleurReservation = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newReservation, setNewReservation] = useState({
    dateDebResv: "",
    dateFinResv: "",
    utilisateurId: "",
    logementId: ""
  });

  // Charger toutes les réservations
  useEffect(() => {
    fetch("http://localhost:8080/api/reservations")
      .then(res => res.json())
      .then(data => setReservations(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // Gestion des inputs
  const handleChange = (e) => {
    setNewReservation({ ...newReservation, [e.target.name]: e.target.value });
  };

  // Ajouter une réservation
  const handleAdd = async () => {
    const { dateDebResv, dateFinResv, utilisateurId, logementId } = newReservation;

    if (!dateDebResv || !dateFinResv || !utilisateurId || !logementId) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    // Préparer le payload comme attendu par Spring Boot
    const payload = {
      dateDebResv,
      dateFinResv,
      utilisateur: { idUtilisateur: parseInt(utilisateurId) },
      logement: { idLogement: parseInt(logementId) }
    };

    try {
      const res = await fetch("http://localhost:8080/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.status === 409) {
        alert("Conflit : Le logement est déjà réservé sur cette période !");
        return;
      }

      if (!res.ok) {
        const errorJson = await res.json().catch(() => null);
        if (errorJson && errorJson.message) {
          throw new Error(errorJson.message);
        } else {
          throw new Error("Erreur interne du serveur");
        }
      }

      const saved = await res.json();
      setReservations([...reservations, saved]);
      setNewReservation({ dateDebResv: "", dateFinResv: "", utilisateurId: "", logementId: "" });
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'ajout de la réservation : " + err.message);
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Mes Réservations</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="date"
          name="dateDebResv"
          value={newReservation.dateDebResv}
          onChange={handleChange}
          style={{ marginRight: "5px" }}
        />
        <input
          type="date"
          name="dateFinResv"
          value={newReservation.dateFinResv}
          onChange={handleChange}
          style={{ marginRight: "5px" }}
        />
        <input
          type="number"
          name="utilisateurId"
          placeholder="ID Utilisateur"
          value={newReservation.utilisateurId}
          onChange={handleChange}
          style={{ marginRight: "5px" }}
        />
        <input
          type="number"
          name="logementId"
          placeholder="ID Logement"
          value={newReservation.logementId}
          onChange={handleChange}
          style={{ marginRight: "5px" }}
        />
        <button onClick={handleAdd}>Ajouter</button>
      </div>

      <table border="1" cellPadding="5" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Date Début</th>
            <th>Date Fin</th>
            <th>ID Utilisateur</th>
            <th>ID Logement</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map(r => (
            <tr key={r.idReservation}>
              <td>{r.idReservation}</td>
              <td>{r.dateDebResv}</td>
              <td>{r.dateFinResv}</td>
              <td>{r.utilisateur?.idUtilisateur}</td>
              <td>{r.logement?.idLogement}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BailleurReservation;

