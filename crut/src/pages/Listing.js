import React from "react";
import { useParams, Link } from "react-router-dom";
import listings from "../data/listings";
import "../styles/listing.css";

function Listing() {
  const { id } = useParams();
  const listing = listings.find((l) => l.id === parseInt(id));

  if (!listing) return <p>Annonce introuvable.</p>;

  return (
    <div className="listing-container">
      <img src={listing.image} alt={listing.title} className="listing-image" />
      <h2 className="listing-title">{listing.title}</h2>
      <p className="listing-location">{listing.location}</p>
      <p className="listing-description">{listing.description}</p>
      <Link to={`/booking/${listing.id}`} className="listing-btn">
        Réserver
      </Link>
    </div>
  );
}

export default Listing;
