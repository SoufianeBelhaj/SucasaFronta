import React from "react";
import { useParams, Link } from "react-router-dom";
import listings from "../data/listings";

function Listing() {
  const { id } = useParams();
  const listing = listings.find((l) => l.id === parseInt(id));

  if (!listing) return <p>Annonce introuvable.</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      <img
        src={listing.image}
        alt={listing.title}
        style={{ width: "100%", borderRadius: "10px", marginBottom: "20px" }}
      />
      <h2 style={{ color: "#0077ff" }}>{listing.title}</h2>
      <p style={{ color: "#555", marginBottom: "10px" }}>{listing.location}</p>
      <p style={{ marginBottom: "20px" }}>{listing.description}</p>
      <Link
        to={`/booking/${listing.id}`}
        className="btn"
        style={{
          backgroundColor: "#0077ff",
          color: "white",
          padding: "10px 15px",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
        Réserver
      </Link>
    </div>
  );
}

export default Listing;
