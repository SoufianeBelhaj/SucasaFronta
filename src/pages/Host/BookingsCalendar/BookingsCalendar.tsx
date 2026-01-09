import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useQueries } from "@tanstack/react-query";

import Calendar from "../../../components/Calendar/Calendar";
import { BookingsDrawer } from "../../../components/BookingsDrawer/BookingsDrawer";

import { listingBookingsInfoQuery } from "../../../queries/listingBookingsInfoQuery";
import { userByIdQuery } from "../../../queries/userByIdQuery";
import { getBookingsCountByDay } from "../../../utils/calendar";
import { format } from "../../../utils/format";
import type { Listing } from "../../../types/listing";

import styles from "./bookingsCalendar.module.css";

const BookingsCalendar = () => {
    const { listings } = useOutletContext() as { listings: Listing[] };
    const today = new Date();
    const [selectedDate, setSelectedDate] = useState<Date | null>(today);
    const STATUS = "confirmed";

    const { data: bookings, pending } = useQueries({
        queries: listings
            ? listings.map((listing) => ({
                ...listingBookingsInfoQuery(listing.id, STATUS),
                enabled: !!listing.id,
            }))
            : [],
        combine: (results) => ({
            data: results.map((result) => result.data).filter((data) => !!data),
            pending: results.some((result) => result.isPending),
        }),
    });

    const flatBookings = bookings ? bookings.flat() : [];
    const bookingsCount = getBookingsCountByDay(flatBookings);
    const selectedDateKey = selectedDate ? format(selectedDate) : null;
    const selectedDateBookings = flatBookings.filter(booking => {
        if (!booking || !selectedDate) return false;

        const startDate = new Date(`${booking.start}T00:00:00`);
        const endDate = new Date(`${booking.end}T23:59:59`);

        return selectedDate >= startDate && selectedDate <= endDate;
    });

    const { data: users } = useQueries({
        queries: selectedDateBookings
            ? selectedDateBookings.map((booking) => ({
                ...userByIdQuery(booking?.userId),
                enabled: !!booking?.userId,
            }))
            : [],
        combine: (results) => ({
            data: results.map((result) => result.data).filter((data) => !!data),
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
        <div className={styles.calendarPage}>
            <Calendar
                bookingsCount={bookingsCount}
                initialMonth={today.getMonth()}
                initialYear={today.getFullYear()}
                onDaySelect={handleDaySelect}
                selectedDate={selectedDate}
            />

            <div className={styles.separator} />

            <BookingsDrawer
                isOpen={!!selectedDate}
                date={selectedDateKey}
                users={users ?? []}
                onClose={() => setSelectedDate(null)}
            />
        </div>
    );
};

export default BookingsCalendar;
