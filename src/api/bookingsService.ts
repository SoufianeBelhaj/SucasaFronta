import axios from "axios";
import type { Booking } from "../types/booking";
import { buildUrl } from "../utils/buildUrl";
const apiUrl = import.meta.env.VITE_API_URL;

export const bookingsService = {
    getListingBookings: async (listingId: number | undefined, status: string | undefined): Promise<Booking[]> => {
        const url = buildUrl("/bookings", {
            listingId,
            status,
        });

        const { data } = await axios.get<Booking[]>(url);

        return data;
    },
    getBooking: async (bookingId: number | null | undefined) => {
        const { data } = await axios.get<Booking>(`${apiUrl}/bookings/${bookingId}`);
        return data;
    },
    cancelBooking: async (id: number) => {
        const { data } = await axios.delete<Booking>(`${apiUrl}/bookings/${id}`);
        return data;
    },
    getUserBookings: async (userId: number) => {
        const { data } = await axios.get<Booking>(`${apiUrl}/bookings?userId=${userId}`);
        return data;
    },
    addBooking: async (userId: number, listingId: number) => {
        const payload = { userId, listingId }
        const { data, status } = await axios.post(`${apiUrl}/bookings`, payload);
        return { data, status };
    },

}