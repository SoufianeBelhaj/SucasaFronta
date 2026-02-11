import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useQueries } from "@tanstack/react-query";
import Calendar from "../../components/Calendar";
import { BookingsDrawer } from "../../components/BookingsDrawer";
import { LogementReservationInfoQuery } from "../../queries/LogementReservationInfoQuery";
import { UtilisateurByIdQuery } from "../../queries/UtilisateurByIdQuery";
import { getBookingsCountByDay } from "../../utils/calendar";
import { format } from "../../utils/format";
import type { Logement } from "../../types/Logement";
import type { Reservation } from "../../types/Reservation";
import type { Utilisateur } from "../../types/Utilisateur";
import styles from "./styles/bookingsCalendar.module.css";

const BookingsCalendar = () => {
    const { listings } = useOutletContext() as { listings: Logement[] };
    const today = new Date();
    const [selectedDate, setSelectedDate] = useState<Date | null>(today);
    const STATUS = "CONFIRMED";

    // Fetch all reservations for all listings
    const { data: bookings, pending } = useQueries({
        queries: listings && listings.length > 0
            ? listings.map((listing) => ({
                ...LogementReservationInfoQuery(listing.idLogement, STATUS),
                enabled: !!listing.idLogement,
            }))
            : [],
        combine: (results) => ({
            data: results.map((result) => result.data).filter((data) => !!data),
            pending: results.some((result) => result.isPending),
        }),
    });

    // Flatten bookings array
    const flatBookings: Reservation[] = bookings ? bookings.flat() : [];

    // Get bookings count per day for calendar
    const bookingsCount = getBookingsCountByDay(flatBookings);

    // Format selected date for display
    const selectedDateKey = selectedDate ? format(selectedDate) : null;

    // Filter bookings for selected date
    const selectedDateBookings = flatBookings.filter(booking => {
        if (!booking || !selectedDate) return false;

        const startDate = new Date(`${booking.dateDebResv}T00:00:00`);
        const endDate = new Date(`${booking.dateFinResv}T23:59:59`);

        return selectedDate >= startDate && selectedDate <= endDate;
    });

    // Fetch users for selected date bookings
    const { data: users, loading: usersLoading } = useQueries({
        queries: selectedDateBookings && selectedDateBookings.length > 0
            ? selectedDateBookings.map((booking) => ({
                ...UtilisateurByIdQuery(booking?.utilisateur?.idUtilisateur),
                enabled: !!booking?.utilisateur?.idUtilisateur,
            }))
            : [],
        combine: (results) => ({
            data: results.map((result) => result.data).filter((data) => !!data) as Utilisateur[],
            loading: results.some((result) => result.isLoading),
        }),
    });

    // Handle day selection
    function handleDaySelect(date: Date): void {
        if (date.toDateString() === selectedDate?.toDateString()) {
            setSelectedDate(null);
        } else {
            setSelectedDate(date);
        }
    }

    if (pending) {
        return (
            <div className={styles.calendarPage}>
                <div className="flex flex-col items-center justify-center w-full py-16">
                    <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mb-4" />
                    <p className="text-gray-600 text-lg">
                        Chargement des réservations...
                    </p>
                </div>
            </div>
        );
    }

    if (!listings || listings.length === 0) {
        return (
            <div className={styles.calendarPage}>
                <div className="flex flex-col items-center justify-center w-full py-16 text-center">
                    <span className="text-5xl mb-6">🏠</span>
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">
                        Aucun logement
                    </h2>
                    <p className="text-gray-500 text-lg max-w-lg">
                        Vous n'avez pas encore de logements. Créez-en un pour voir vos réservations.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.calendarPage}>
            {/* Left Column - Calendar */}
            <div className="flex-1">
                <div className="mb-6">
                    <h1 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <span>📅</span>
                        Calendrier des réservations
                    </h1>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="bg-blue-600 rounded-lg p-4">
                            <span className="text-xs font-medium text-blue-100 uppercase tracking-wider">
                                Total réservations
                            </span>
                            <p className="text-2xl font-bold text-white mt-1">
                                {flatBookings.length}
                            </p>
                        </div>
                        <div className="bg-blue-600 rounded-lg p-4">
                            <span className="text-xs font-medium text-blue-100 uppercase tracking-wider">
                                Logements
                            </span>
                            <p className="text-2xl font-bold text-white mt-1">
                                {listings.length}
                            </p>
                        </div>
                        {selectedDate && (
                            <div className="bg-blue-700 rounded-lg p-4">
                                <span className="text-xs font-medium text-blue-100 uppercase tracking-wider">
                                    Ce jour
                                </span>
                                <p className="text-2xl font-bold text-white mt-1">
                                    {selectedDateBookings.length}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Calendar Component */}
                    <Calendar
                        bookingsCount={bookingsCount}
                        initialMonth={today.getMonth()}
                        initialYear={today.getFullYear()}
                        onDaySelect={handleDaySelect}
                        selectedDate={selectedDate}
                    />
                </div>

                {/* Empty Bookings State */}
                {flatBookings.length === 0 && (
                    <div className="mt-6 p-8 bg-gray-50 rounded-xl text-center">
                        <p className="text-gray-500 text-lg">
                            📅 Aucune réservation confirmée pour le moment.
                        </p>
                    </div>
                )}
            </div>

            {/* Separator */}
            <div className={styles.separator} />

            {/* Right Column - Bookings Drawer */}
            <div className="w-96">
                <BookingsDrawer
                    isOpen={!!selectedDate}
                    date={selectedDateKey}
                    bookings={selectedDateBookings}
                    users={users ?? []}
                    onClose={() => setSelectedDate(null)}
                />
            </div>
        </div>
    );
};

export default BookingsCalendar;