import axios from "axios";
import type { Listing } from "../types/listing.ts";
import type { DateRange } from "../components/DatePicker/DatePicker.tsx";
import type { Booking } from "../types/booking.ts";
import type { FormDataType } from "../pages/Bookings/Bookings.tsx";


export const listingService = {
    // Get all listings
    getListings: async (startDate?: string | null, endDate?: string | null, query?: string | null): Promise<Listing[]> => {
        let url = 'http://localhost:8080/api/listings';

        if ((startDate && endDate) || query) {
            url = `${url}?`
            url = startDate ? `${url}&start=${startDate}` : url;
            url = endDate ? `${url}&end=${endDate}` : url;
            url = query ? `${url}&query=${query}` : url;
        }

        const { data } = await axios.get<Listing[]>(url);
        return data;
    },
    getListing: async (id: number): Promise<Listing> => {
        const { data } = await axios.get<Listing>(`http://localhost:8080/api/listings/${id}`);
        return data;
    },
    getBookingListing: async (bookingId: number): Promise<Listing> => {
        const { data } = await axios.get<Listing>(`http://localhost:8080/api/listings?bookingId=${bookingId}`);
        return data;
    },
    addBooking: async (payload: { userId: number, listingId: number } & FormDataType & DateRange) => {
        const { data, status } = await axios.post("http://localhost:8080/api/bookings", payload);
        return { data, status };
    },
    getUserListings: async (userId: number): Promise<Listing[]> => {
        const { data } = await axios.get<Listing[]>(`http://localhost:8080/api/listings?userId=${userId}`);
        return data;
    },
}