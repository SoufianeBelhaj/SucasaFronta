import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { bookingInfoQuery } from "../../queries/bookingInfoQuery";
import { listingInfoQuery } from "../../queries/listingInfoQuery";
import { userByIdQuery } from "../../queries/userByIdQuery";
import { cancelBookingMutation } from "../../queries/cancelBookingMutation";
import styles from "./bookingDetails.module.css";

export default function BookingConfirmation() {
    const { id } = useParams();
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    // 1. Booking Query (Type inferred from queryFn return)
    const { data: booking, isLoading: bookingLoading } = useQuery({
        ...bookingInfoQuery(parseInt(id || "0")),
        enabled: !!id
    });

    // 2. Listing Query (Dependent query)
    const { data: listing } = useQuery({
        ...listingInfoQuery(booking?.listingId.toString() || "0"),
        enabled: !!booking?.listingId,
    });

    // 3. User Query (Dependent query)
    const { data: user } = useQuery({
        ...userByIdQuery(booking?.userId),
        enabled: !!booking?.userId,
    });

    const cancelMutation = useMutation({
        ...cancelBookingMutation(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["bookings"] });
            navigate("/my-bookings");
        },
    });

    if (!id) return "Please select a booking!";
    if (bookingLoading) return <p>Chargement...</p>;
    if (!booking) return "Booking not found!";
    if (!listing) return "Listing not found!"
    if (!user) return "User not found!"

    const handleCancel = () => {
        if (window.confirm("Êtes-vous sûr de vouloir annuler cette réservation ?")) {
            cancelMutation.mutate(booking.id);
        }
    };

    const nights = Math.ceil(
        (new Date(booking.end).getTime() - new Date(booking.start).getTime()) /
        (1000 * 60 * 60 * 24)
    );

    const totalPrice = nights * (listing.price ?? 0);
    const canCancel = new Date(booking.start) > new Date();

    return (
        <div className={styles.bookingDetailsContainer}>
            <header className={styles.bookingDetailsHeader}>
                <h1>Détails de la réservation</h1>
                <span className={styles.statusBadge}>À venir</span>
                <p className={styles.bookingId}>Réservation #{booking.id}</p>
            </header>

            <div className={styles.card}>
                <h2>🏡 Logement</h2>
                <div className={styles.row}>
                    <span>Titre</span>
                    <strong>{listing.title}</strong>
                </div>
                <div className={styles.row}>
                    <span>Adresse</span>
                    <strong>{`${listing.number} ${listing.road} ${listing.city} ${listing.postcode}, ${listing.country}`}</strong>
                </div>
                <div className={styles.row}>
                    <span>Prix par nuit</span>
                    <strong>{listing.price} €</strong>
                </div>
            </div>

            <div className={styles.card}>
                <h2>👤 Voyageur</h2>
                <div className={styles.row}>
                    <span>Nom</span>
                    <strong>{user.fName} {user.lName}</strong>
                </div>
                <div className={styles.row}>
                    <span>Email</span>
                    <strong>{user.email}</strong>
                </div>
                <div className={styles.row}>
                    <span>Téléphone</span>
                    <strong>{user.phoneNum}</strong>
                </div>
            </div>

            <div className={styles.card}>
                <h2>📅 Séjour</h2>
                <div className={styles.row}>
                    <span>Arrivée</span>
                    <strong>{new Date(booking.start).toLocaleDateString()}</strong>
                </div>
                <div className={styles.row}>
                    <span>Départ</span>
                    <strong>{new Date(booking.end).toLocaleDateString()}</strong>
                </div>
                <div className={styles.row}>
                    <span>Nombre de nuits</span>
                    <strong>{nights}</strong>
                </div>

                <div className={styles.totalBox}>
                    <span>Montant total</span>
                    <strong>{totalPrice} €</strong>
                </div>
            </div>

            <div className={styles.actions}>
                {canCancel ? (
                    <button className={styles.cancelButton} onClick={handleCancel}>
                        Annuler la réservation
                    </button>
                ) : (
                    <p className={styles.cancelInfo}>
                        Cette réservation ne peut plus être annulée.
                    </p>
                )}

                <button
                    className={styles.secondaryButton}
                    onClick={() => navigate("/my-bookings")}
                >
                    Retour à mes réservations
                </button>
            </div>
        </div>
    );
}