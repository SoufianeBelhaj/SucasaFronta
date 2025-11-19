import React, { useEffect, useState } from "react";

const BailleurLogement = () => {
  const [logements, setLogements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newLogement, setNewLogement] = useState({
    surfaceLogement: "",
    prixResvLogement: "",
    typeLogementId: ""
  });

  // Charger tous les logements
  useEffect(() => {
    fetch("http://localhost:8080/api/logements")
      .then(res => res.json())
      .then(data => setLogements(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // Gestion des inputs
  const handleChange = (e) => {
    setNewLogement({ ...newLogement, [e.target.name]: e.target.value });
  };

  // Ajouter un logement
  const handleAdd = async () => {
    const { surfaceLogement, prixResvLogement, typeLogementId } = newLogement;

    if (!surfaceLogement || !prixResvLogement || !typeLogementId) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    const payload = {
      surfaceLogement: parseFloat(surfaceLogement),
      prixResvLogement: parseFloat(prixResvLogement),
      typeLogement: { idType: parseInt(typeLogementId) }
    };

    try {
      const res = await fetch("http://localhost:8080/api/logements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText);
      }

      const saved = await res.json();
      setLogements([...logements, saved]);
      setNewLogement({ surfaceLogement: "", prixResvLogement: "", typeLogementId: "" });
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'ajout du logement : " + err.message);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Mes Logements</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="number"
          name="surfaceLogement"
          placeholder="Surface (m²)"
          value={newLogement.surfaceLogement}
          onChange={handleChange}
          style={{ marginRight: "5px" }}
        />
        <input
          type="number"
          name="prixResvLogement"
          placeholder="Prix (MAD)"
          value={newLogement.prixResvLogement}
          onChange={handleChange}
          style={{ marginRight: "5px" }}
        />
        <input
          type="number"
          name="typeLogementId"
          placeholder="ID Type Logement"
          value={newLogement.typeLogementId}
          onChange={handleChange}
          style={{ marginRight: "5px" }}
        />
        <button onClick={handleAdd}>Ajouter</button>
      </div>

      <table border="1" cellPadding="5" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Surface</th>
            <th>Prix</th>
            <th>Type (ID)</th>
          </tr>
        </thead>
        <tbody>
          {logements.map(l => (
            <tr key={l.idLogement}>
              <td>{l.idLogement}</td>
              <td>{l.surfaceLogement}</td>
              <td>{l.prixResvLogement}</td>
              <td>{l.typeLogement?.idType}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BailleurLogement;

