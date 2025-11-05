import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import listings from "../data/listings";
import axios from "axios";
import "../styles/Booking.css";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const listing = listings.find((l) => l.id === parseInt(id));
  const [duree, setDuree] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (!listing) return <p>Erreur : logement introuvable.</p>;

  const handleBooking = async () => {
    if (!duree) {
      setError("Veuillez entrer la durée de location.");
      return;
    }

    const reservationPayload = {
      dureeDeLocation: duree,
      locataire: { idLocataire: 1 }, // Replace with current user ID
      locationAvecFamille: listing.type === "famille" ? { id: listing.id } : null,
      locationSansColoc: listing.type === "coloc" ? { id: listing.id } : null,
    };

    try {
      await axios.post("http://localhost:8080/reservations", reservationPayload);
      setSuccess(true);
      setError("");
      setTimeout(() => navigate("/"), 2000); // redirect after 2s
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la réservation.");
      setSuccess(false);
    }
  };

  return (
    <div className="booking-container">
      <h2>Réservation pour {listing.title}</h2>
      <p>Prix : {listing.price} €/nuit</p>

      <input
        type="text"
        placeholder="Durée de location (ex: 3 nuits)"
        value={duree}
        onChange={(e) => setDuree(e.target.value)}
        className="booking-input"
      />

      <button className="booking-btn" onClick={handleBooking}>
        Confirmer la réservation
      </button>

      {success && <p className="booking-success">Réservation confirmée !</p>}
      {error && <p className="booking-error">{error}</p>}
    </div>
  );
}

export default Booking;
