import React, { useState, useEffect } from "react";
import listingsData from "../data/listings"; 
import "../styles/home.css";

import LocataireNavbar from "../components/LocataireNavbar";

function LocataireSession() {
    const [mesReservations, setMesReservations] = useState([]);
    const [locataireName, setLocataireName] = useState("Mon Nom"); // À remplacer via session/API

    useEffect(() => {
        const locataireId = 2;

        const reservations = listingsData.filter(
            (listing) => listing.reservations && listing.reservations.includes(locataireId)
        );

        setMesReservations(reservations);
    }, []);

    return (
        <>
            <LocataireNavbar />
            <div className="session-locataire-container">
                <div className="session-header">
                    <h1>Bienvenue, {locataireName}</h1>
                    <p>Voici vos réservations :</p>
                </div>

                <div className="locataire-grid">
                    {mesReservations.length === 0 ? (
                        <p>Aucune réservation pour le moment.</p>
                    ) : (
                        mesReservations.map((listing) => (
                            <div className="locataire-card" key={listing.id}>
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

export default LocataireSession;
