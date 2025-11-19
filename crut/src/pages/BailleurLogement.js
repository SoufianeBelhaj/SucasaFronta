import React, { useEffect, useState } from "react";
import axios from "axios";
import BailleurNavbar from "../components/BailleurNavbar";

function BailleurLogement() {
  const [logements, setLogements] = useState([]);
  const [loading, setLoading] = useState(true);

  // À changer quand tu ajoutes l'authentification
  const idBailleur = 1;

  useEffect(() => {
    axios
      .get(`http://localhost:8080/logements/bailleur/${idBailleur}`)
      .then((res) => {
        setLogements(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Chargement...</p>;

  return (
    <>
      <BailleurNavbar />

      <div className="logement-container">
        <h1>Mes Logements</h1>

        {logements.length === 0 ? (
          <p>Vous n'avez aucun logement enregistré.</p>
        ) : (
          <div className="logement-grid">
            {logements.map((l) => (
              <div key={l.id_logement} className="logement-card">
                <h3>Logement #{l.id_logement}</h3>

                <p>
                  <strong>Type :</strong> {l.typeLogement?.type_log}
                </p>

                <p>
                  <strong>Surface :</strong> {l.surface_logement} m²
                </p>

                <p>
                  <strong>Prix :</strong> {l.prix_resv_logement} €
                </p>

                <a
                  className="btn-details"
                  href={`/bailleur/reservations/${l.id_logement}`}
                >
                  Voir réservations
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default BailleurLogement;
