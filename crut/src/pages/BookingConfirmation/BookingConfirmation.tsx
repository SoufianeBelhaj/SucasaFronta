import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import "./bookingConfirmation.css";
import { bookingInfoQuery } from "../../queries/bookingInfoQuery";
import { listingInfoQuery } from "../../queries/listingInfoQuery";
import { userByIdQuery } from "../../queries/userByIdQuery";
import { cancelBookingMutation } from "../../queries/cancelBookingMutation";

export default function BookingConfirmation() {
    const { id } = useParams();
    const { data: booking, isLoading: bookingLoading } = useQuery(bookingInfoQuery(id));
    const { data: listing } = useQuery({
        ...listingInfoQuery(booking?.listingId),
        enabled: !!booking,
    });
    const { data: user } = useQuery({
        ...userByIdQuery(booking?.userId),
        enabled: !!booking,
    });

    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const cancelMutation = useMutation({
        ...cancelBookingMutation(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["bookings"] });
            navigate("/my-bookings");
        },
    });

    const handleCancel = () => {
        const confirmed = window.confirm(
            "Êtes-vous sûr de vouloir annuler cette réservation ?"
        );

        if (!confirmed) return;

        cancelMutation.mutate(booking.id);
    };

    if (bookingLoading || !booking || !listing || !user) {
        return <p>Chargement...</p>;
    }

    const nights = Math.ceil(
        (new Date(booking.end).getTime() - new Date(booking.start).getTime()) /
        (1000 * 60 * 60 * 24)
    );

    const totalPrice = nights * listing.price;
    const canCancel = new Date(booking.start) > new Date();

    return (
        <div className="confirmation-container">
            <h1>Détails de réservation</h1>

            <div className="info-section">
                <h2>Logement</h2>
                <ul>
                    <li><strong>Titre :</strong> {listing.title}</li>
                    <li><strong>Adresse :</strong> {listing.location}</li>
                    <li><strong>Prix par nuit :</strong> {listing.price} €</li>
                </ul>
            </div>

            <div className="info-section">
                <h2>Réservation</h2>
                <ul>
                    <li><strong>Identifiant :</strong> {booking.id}</li>
                    <li><strong>Arrivée :</strong> {new Date(booking.start).toDateString()}</li>
                    <li><strong>Départ :</strong> {new Date(booking.end).toDateString()}</li>
                    <li><strong>Nuits :</strong> {nights}</li>
                    <li><strong>Prix total :</strong> {totalPrice} €</li>
                </ul>
            </div>

            <div className="info-section">
                <h2>Vos informations</h2>
                <ul>
                    <li><strong>Prénom :</strong> {user.fName}</li>
                    <li><strong>Nom :</strong> {user.lName}</li>
                    <li><strong>Email :</strong> {user.email}</li>
                    <li><strong>Pays :</strong> {user.country}</li>
                    <li><strong>Téléphone :</strong> {user.phoneNum}</li>
                </ul>
            </div>

            {canCancel && (
                <button className="cancel-button" onClick={handleCancel}>
                    Annuler la réservation
                </button>
            )}
            {!canCancel && <p>Cette réservation ne peut plus être annulée.</p>}
        </div>
    );
}

