import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/home.css"; // CSS déjà créé
import LocataireNavbar from "../components/LocataireNavbar";

function LocataireReservation() {
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios
            .get("http://localhost:8080/api/reservations")
            .then((response) => {
                console.log("Données reçues :", response.data);
                // Assurer que c'est un tableau
                const data = response.data;
                setReservations(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setError("Impossible de charger les réservations.");
                setLoading(false);
            });
    }, []);

    if (loading) return <p className="loading-text">Chargement des réservations...</p>;
    if (error) return <p className="error-text">{error}</p>;

    return (
        <div className="reservation-page">
            {/* Barre de navigation */}
            <LocataireNavbar />

            <h1>Liste des Réservations</h1>
            <table className="reservation-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Utilisateur</th>
                    <th>Logement</th>
                    <th>Date de début</th>
                    <th>Date de fin</th>
                </tr>
                </thead>
                <tbody>
                {reservations.length > 0 ? (
                    reservations.map((resv) => (
                        <tr key={resv.id}>
                            <td>{resv.id}</td>
                            <td>{resv.utilisateur.nomUtilisateur} {resv.utilisateur.prenomUtilisateur}</td>
                            <td>{resv.logement.idLogement} - {resv.logement.typeLogement.typeLog}</td>
                            <td>{resv.dateDebResv}</td>
                            <td>{resv.dateFinResv}</td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="5" style={{ textAlign: "center" }}>
                            Aucune réservation trouvée
                        </td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}

export default LocataireReservation;
