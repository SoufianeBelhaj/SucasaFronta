import BookingCard from "../components/BookingCard";
import "./styles/mybookings.css";
import { useQuery, useQueries } from "@tanstack/react-query";
import { UtilisateurReservationInfo } from "../queries/UtilisateurReservationInfo";
import useAuth from "../auth/useAuth";
import { LogementInfoQuery } from "../queries/LogementInfoQuery";

const MyBookings = () => {
    const { user } = useAuth();
    const userId = user?.idUtilisateur;

    const {
        data: bookings,
        isLoading: bookingsLoading,
    } = useQuery({
        ...UtilisateurReservationInfo(userId || 0),
        enabled: Boolean(userId),
    });

    const listingsQueries = useQueries({
        queries: bookings
            ? bookings.map((booking) => ({
                ...LogementInfoQuery(
                    booking.logement?.idLogement?.toString() || ""
                ),
                enabled: Boolean(booking.logement?.idLogement),
            }))
            : [],
    });

    const listingsLoading = listingsQueries.some((q) => q.isPending);

    if (bookingsLoading) {
        return <p>Chargement...</p>;
    }

    if (!bookings || bookings.length === 0) {
        return (
            <div className="my-bookings-container">
                <h1>Mes Réservations</h1>
                <p>Vous n'avez aucune réservation pour le moment.</p>
            </div>
        );
    }

    return (
        <div className="my-bookings-container">
            <h1>Mes Réservations</h1>

            <div className="grid">
                {listingsLoading ? (
                    <p>Chargement des détails...</p>
                ) : (
                    bookings.map((booking, index) => {
                        const listing = listingsQueries[index]?.data;

                        const locationParts = [
                            listing?.number,
                            listing?.road,
                            listing?.city ||
                            listing?.town ||
                            listing?.village,
                            listing?.postcode,
                            listing?.country,
                        ].filter(Boolean);

                        const location = locationParts.join(", ");

                        return (
                            <BookingCard
                                key={booking.idReservation}
                                id={booking.idReservation}
                                images={listing?.image || ""}
                                title={
                                    listing?.title ||
                                    booking.logement?.title ||
                                    "Logement"
                                }
                                location={location}
                                startDate={booking.dateDebResv}
                                endDate={booking.dateFinResv}
                                status={booking.status}
                            />
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default MyBookings;
