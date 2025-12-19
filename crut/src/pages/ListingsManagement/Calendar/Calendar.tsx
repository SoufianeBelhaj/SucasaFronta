import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useQueries } from "@tanstack/react-query";
import BookingsCalendar from "../../../components/BookingsCalendar/BookingsCalendar";
import { BookingsDrawer } from "../../../components/BookingsDrawer/BookingsDrawer";
import { listingBookingsInfoQuery } from "../../../queries/listingBookingsInfoQuery";
import { userByIdQuery } from "../../../queries/userByIdQuery";
import { getBookingsCountByDay } from "../../../utils/calendar";
import { format } from "../../../utils/format";
import "./calendar.css";

const Calendar = () => {
    const { listings } = useOutletContext();
    const today = new Date();
    const [selectedDate, setSelectedDate] = useState<Date | null>(today);

    const { data: bookings, pending } = useQueries({
        queries: listings
            ? listings.map((listing) => ({
                ...listingBookingsInfoQuery(listing.id, "confirmed"),
                enabled: !!listings,
            }))
            : [],
        combine: (results) => ({
            data: results.map((result) => result.data),
            pending: results.some((result) => result.isPending),
        }),
    });

    const flatBookings = bookings ? bookings.flat() : [];

    const bookingsCount = getBookingsCountByDay(flatBookings);

    const selectedDateKey = selectedDate ? format(selectedDate) : null;

    const selectedDateBookings = flatBookings.filter((booking) => {
        return !!booking && (new Date(booking.start+"T00:00:00") <= selectedDate && new Date(booking.end) >= selectedDate)
    });

    const { data: users, loading: isUserQueriesPending } = useQueries({
        queries: selectedDateBookings
            ? selectedDateBookings.map((booking) => ({
                ...userByIdQuery(booking.userId),
                enabled: !!selectedDateBookings,
            }))
            : [],
        combine: (results) => ({
            data: results.map((result) => result.data),
            loading: results.some((result) => result.isLoading),
        }),
    });

    if (pending) return <p>Chargement...</p>;


    function handleDaySelect(date: Date): void {
        if (date.toDateString() === selectedDate?.toDateString())
            setSelectedDate(null)
        else
            setSelectedDate(date)
    }

    return (
        <div className="calendar-page">
            <BookingsCalendar
                bookingsCount={bookingsCount}
                initialMonth={today.getMonth()}
                initialYear={today.getFullYear()}
                minYear={today.getFullYear()}
                maxYear={2030}
                onDaySelect={handleDaySelect}
                selectedDate={selectedDate}
            />

            <BookingsDrawer
                isOpen={!!selectedDate}
                date={selectedDateKey}
                users={isUserQueriesPending ? [] : users}
                onClose={() => setSelectedDate(null)}
            />
        </div>
    );
};

export default Calendar;
