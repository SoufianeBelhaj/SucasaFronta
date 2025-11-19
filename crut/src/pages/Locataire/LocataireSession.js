import React, { useState, useEffect } from "react";
import listingsData from "../../data/listings";
import "../../styles/home.css";
import LocataireNavbar from "../../components/LocataireNavbar";
import SearchBar from "../../components/SearchBar";

function LocataireSession() {
    const [mesReservations, setMesReservations] = useState([]);
    const [filteredReservations, setFilteredReservations] = useState([]);
    const [locataireName, setLocataireName] = useState("Mon Nom"); // Will be set from session/localStorage

    useEffect(() => {
        // Get logged-in user from localStorage
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user) return;

        setLocataireName(user.nomUtilisateur || "Mon Nom");
        const locataireId = user.idUtilisateur;

        // Filter listings reserved by this user
        const reservations = listingsData.filter(
            (listing) => listing.reservations && listing.reservations.includes(locataireId)
        );

        setMesReservations(reservations);
        setFilteredReservations(reservations);
    }, []);

    const handleSearch = (query) => {
        setFilteredReservations(
            mesReservations.filter((listing) =>
                listing.title.toLowerCase().includes(query.toLowerCase())
            )
        );
    };

    return (
        <>
            <LocataireNavbar />

            <div className="home-container">
                <div className="home-header">
                    <h1>Bienvenue, {locataireName}</h1>
                    <p>Voici vos réservations :</p>
                </div>

                <div className="search-bar-container">
                    <SearchBar onSearch={handleSearch} />
                </div>

                <div className="grid">
                    {filteredReservations.length === 0 ? (
                        <p>Aucune réservation pour le moment.</p>
                    ) : (
                        filteredReservations.map((listing) => (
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

export default LocataireSession;
