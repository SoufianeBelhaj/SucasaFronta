import axios from "axios";
import type { Booking } from "../types/booking";

export const bookingsService = {
    getListingBookings: async (listingId: number, status: string | undefined): Promise<Booking[]> => {
        let url = `http://localhost:8080/api/bookings?listingId=${listingId}`;

        if (status)
            url = `${url}&status=${status}`

        const { data } = await axios.get<Booking[]>(url);

        return data;
    },
    getBooking: async (bookingId: number | null | undefined) => {
        const { data } = await axios.get<Booking>(`http://localhost:8080/api/bookings/${bookingId}`);
        return data;
    },
    // bookingService.ts
    cancelBooking: async (id: string) => {
        const { data } = await axios.delete<Booking>(`http://localhost:8080/api/bookings/${id}`);
        return data;
    },
    getUserBookings: async (userId: number) => {
        const { data } = await axios.get<Booking>(`http://localhost:8080/api/bookings?userId=${userId}`);
        return data;
    }

}