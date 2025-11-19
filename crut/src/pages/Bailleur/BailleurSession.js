import React, { useState, useEffect } from "react";
import listingsData from "../../data/listings";
import "../../styles/home.css"; // même style que Home
import BailleurNavbar from "../../components/BailleurNavbar";

function BailleurSession() {
    const [bailleurListings, setBailleurListings] = useState([]);
    const [bailleurName, setBailleurName] = useState("Mon Nom"); // à remplacer via API/session

useEffect(() => {
    setBailleurListings(listingsData); // afficher tous les listings pour tester
}, []);
    return (
        <>
            <BailleurNavbar />

            <div className="home-container"> {/* même container que Home */}
                <div className="home-header">
                    <h1>Bienvenue, {bailleurName}</h1>
                    <p>Voici vos annonces publiées :</p>
                </div>

                <div className="search-bar-container">
                    {/* Optionnel : barre de recherche filtrée pour ce bailleur */}
                </div>

                <div className="grid">
                    {bailleurListings.length === 0 ? (
                        <p>Aucune annonce pour le moment.</p>
                    ) : (
                        bailleurListings.map((listing) => (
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
                    )}
                </div>
            </div>
        </>
    );
}

export default BailleurSession;
