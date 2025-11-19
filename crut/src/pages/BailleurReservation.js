import React, { useEffect, useState } from "react";
import axios from "axios";
import BailleurNavbar from "../components/BailleurNavbar";

function BailleurReservation() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  // A modifier quand l'auth sera prête
  const idBailleur = 1;

  useEffect(() => {
    axios
      .get(`http://localhost:8080/reservations/bailleur/${idBailleur}`)
      .then((res) => {
        setReservations(res.data);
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

      <div className="reservation-container">
        <h1>Mes réservations</h1>

        {reservations.length === 0 ? (
          <p>Aucune réservation trouvée.</p>
        ) : (
          <div className="reservation-grid">
            {reservations.map((r) => (
              <div key={r.id} className="reservation-card">
                <h3>Réservation #{r.id}</h3>

                <p>
                  <strong>Date début :</strong> {r.dateDebResv}
                </p>
                <p>
                  <strong>Date fin :</strong> {r.dateFinResv}
                </p>

                <p>
                  <strong>Logement :</strong> {r.logement?.id_logement}  
                </p>

                <p>
                  <strong>Client :</strong> {r.utilisateur?.nom_utilisateur}{" "}
                  {r.utilisateur?.prenom_utilisateur}
                </p>

                <p>
                  <strong>Email :</strong> {r.utilisateur?.email}
                </p>

                <p>
                  <strong>Téléphone :</strong> {r.utilisateur?.num_telephone}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default BailleurReservation;
