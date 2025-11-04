import React from "react";
import { Link } from "react-router-dom";
import "../styles/card.css";

function Card({ listing }) {
  return (
    <div className="card">
      <img src={listing.image} alt={listing.title} />
      <h3>{listing.title}</h3>
      <p>{listing.location}</p>
      <p><strong>{listing.price} €/nuit</strong></p>
      <Link to={`/listing/${listing.id}`}>Voir plus</Link>
    </div>
  );
}

export default Card;
