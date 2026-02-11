import type { Booking } from "../types/Reservation";

export function getBookingsCountByDay(bookings: Booking[]) {
    const map: Record<string, number> = {};

    bookings.forEach((booking) => {
        if (!!booking) {
            let current = new Date(booking.start);
            const end = new Date(booking.end);

            while (current <= end) {
                const key = current.toISOString().split("T")[0];
                if (key)
                    map[key] = (map[key] || 0) + 1;
                current.setDate(current.getDate() + 1);
            }
        }
    });

    return map;
}
