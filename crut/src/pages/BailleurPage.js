import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/home.css";

function BailleurPage() {
  const [listings, setListings] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch listings for the logged-in bailleur
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await axios.get("http://localhost:8080/bailleurs/1/locations");
        setListings(response.data);
        setFiltered(response.data);
      } catch (err) {
        console.error("Erreur lors du chargement des locations :", err);
      }
    };
    fetchListings();
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setFiltered(
      listings.filter((l) =>
        l.title.toLowerCase().includes(query.toLowerCase())
      )
    );
  };

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Vos logements</h1>
        <p>Gérez vos locations et visualisez vos annonces publiées.</p>
      </div>

      <div className="search-bar-container">
        <input
          type="text"
          placeholder="Rechercher un logement..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "12px 16px",
            borderRadius: "10px",
            border: "1.5px solid #e2e8f0",
            fontSize: "15px",
            outline: "none",
          }}
        />
      </div>

      <div className="grid">
        {filtered.length > 0 ? (
          filtered.map((listing) => (
            <div className="card" key={listing.id}>
              <img src={listing.image} alt={listing.title} />
              <div className="card-content">
                <h3>{listing.title}</h3>
                <p>{listing.location}</p>
                <p>
                  <strong>{listing.price} €/nuit</strong>
                </p>
                <a href={`/listing/${listing.id}`}>Voir plus</a>
              </div>
            </div>
          ))
        ) : (
          <p>Aucune location trouvée.</p>
        )}
      </div>
    </div>
  );
}

export default BailleurPage;
