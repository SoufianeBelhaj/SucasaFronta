import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ReservationInfoQuery } from "../queries/ReservationInfoQuery";
import { LogementInfoQuery } from "../queries/LogementInfoQuery";
import { UtilisateurByIdQuery } from "../queries/UtilisateurByIdQuery";
import { cancelReservationMutation } from "../queries/cancelReservationMutation";
import styles from "./styles/bookingDetails.module.css";

export default function BookingConfirmation() {
    const { id } = useParams();
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    // 1. Booking Query
    const { data: booking, isLoading: bookingLoading, isError: bookingError } = useQuery({
        ...ReservationInfoQuery(parseInt(id || "0")),
        enabled: !!id
    });

    // 2. Listing Query (Dependent query)
    const { data: listing, isLoading: listingLoading } = useQuery({
        ...LogementInfoQuery(booking?.logement?.idLogement?.toString() || "0"),
        enabled: !!booking?.logement?.idLogement,
    });

    // 3. User Query (Dependent query)
    const { data: user, isLoading: userLoading } = useQuery({
        ...UtilisateurByIdQuery(booking?.utilisateur?.idUtilisateur),
        enabled: !!booking?.utilisateur?.idUtilisateur,
    });

    const cancelMutation = useMutation({
        ...cancelReservationMutation(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["bookings"] });
            navigate("/my-bookings");
        },
    });

    // Loading states
    if (!id) return <div className={styles.error}>Please select a booking!</div>;
    if (bookingLoading || listingLoading || userLoading) {
        return <div className={styles.loading}>Chargement...</div>;
    }

    // Error states
    if (bookingError || !booking) {
        return <div className={styles.error}>Réservation introuvable!</div>;
    }
    if (!listing) {
        return <div className={styles.error}>Logement introuvable!</div>;
    }
    if (!user) {
        return <div className={styles.error}>Utilisateur introuvable!</div>;
    }

    const handleCancel = () => {
        if (window.confirm("Êtes-vous sûr de vouloir annuler cette réservation ?")) {
            cancelMutation.mutate(booking.idReservation);
        }
    };

    const nights = Math.ceil(
        (new Date(booking.dateFinResv).getTime() - new Date(booking.dateDebResv).getTime()) /
        (1000 * 60 * 60 * 24)
    );

    const totalPrice = booking.totalPrice || nights * (listing.price ?? 0);
    const canCancel = booking.status !== "CANCELLED" && new Date(booking.dateDebResv) > new Date();

    // Status badge text and style
    const getStatusInfo = (status: string) => {
        switch (status) {
            case "CONFIRMED":
                return { text: "Confirmée", className: styles.statusConfirmed };
            case "PENDING":
                return { text: "En attente", className: styles.statusPending };
            case "CANCELLED":
                return { text: "Annulée", className: styles.statusCancelled };
            default:
                return { text: "À venir", className: styles.statusBadge };
        }
    };

    const statusInfo = getStatusInfo(booking.status);

    return (
        <div className={styles.bookingDetailsContainer}>
            <header className={styles.bookingDetailsHeader}>
                <h1>Détails de la réservation</h1>
                <span className={`${styles.statusBadge} ${statusInfo.className}`}>
                    {statusInfo.text}
                </span>
                <p className={styles.bookingId}>Réservation #{booking.idReservation}</p>
            </header>

            <div className={styles.card}>
                <h2>🏡 Logement</h2>
                <div className={styles.row}>
                    <span>Titre</span>
                    <strong>{listing.title}</strong>
                </div>
                <div className={styles.row}>
                    <span>Adresse</span>
                    <strong>
                        {[
                            listing.number,
                            listing.road,
                            listing.city,
                            listing.postcode,
                            listing.country
                        ].filter(Boolean).join(', ')}
                    </strong>
                </div>
                <div className={styles.row}>
                    <span>Prix par nuit</span>
                    <strong>{listing.price} €</strong>
                </div>
                <div className={styles.row}>
                    <span>Capacité</span>
                    <strong>{listing.guests} voyageurs · {listing.bedrooms} chambres · {listing.bathrooms} salles de bain</strong>
                </div>
            </div>

            <div className={styles.card}>
                <h2>👤 Voyageur</h2>
                <div className={styles.row}>
                    <span>Nom</span>
                    <strong>{user.prenomUtilisateur} {user.nomUtilisateur}</strong>
                </div>
                <div className={styles.row}>
                    <span>Email</span>
                    <strong>{user.email}</strong>
                </div>
                {user.numTelephone && (
                    <div className={styles.row}>
                        <span>Téléphone</span>
                        <strong>{user.numTelephone}</strong>
                    </div>
                )}
                {user.country && (
                    <div className={styles.row}>
                        <span>Pays</span>
                        <strong>{user.country}</strong>
                    </div>
                )}
            </div>

            <div className={styles.card}>
                <h2>📅 Séjour</h2>
                <div className={styles.row}>
                    <span>Arrivée</span>
                    <strong>{new Date(booking.dateDebResv).toLocaleDateString('fr-FR', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    })}</strong>
                </div>
                <div className={styles.row}>
                    <span>Départ</span>
                    <strong>{new Date(booking.dateFinResv).toLocaleDateString('fr-FR', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    })}</strong>
                </div>
                <div className={styles.row}>
                    <span>Nombre de nuits</span>
                    <strong>{nights} {nights > 1 ? 'nuits' : 'nuit'}</strong>
                </div>

                <div className={styles.totalBox}>
                    <span>Montant total</span>
                    <strong>{totalPrice.toFixed(2)} €</strong>
                </div>
            </div>

            <div className={styles.actions}>
                {canCancel ? (
                    <button
                        className={styles.cancelButton}
                        onClick={handleCancel}
                        disabled={cancelMutation.isPending}
                    >
                        {cancelMutation.isPending ? 'Annulation...' : 'Annuler la réservation'}
                    </button>
                ) : (
                    <p className={styles.cancelInfo}>
                        {booking.status === "CANCELLED"
                            ? "Cette réservation a été annulée."
                            : "Cette réservation ne peut plus être annulée."}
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