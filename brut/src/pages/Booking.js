import React from "react";
import { useParams } from "react-router-dom";
import listings from "../data/listings";

function Booking() {
  const { id } = useParams();
  const listing = listings.find((l) => l.id === parseInt(id));

  if (!listing) return <p>Erreur : logement introuvable.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Réservation pour {listing.title}</h2>
      <p>Prix : {listing.price} €/nuit</p>
      <button className="btn">Confirmer la réservation</button>
    </div>
  );
}

export default Booking;
