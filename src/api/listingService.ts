import axios from "axios";
import type { Listing } from "../types/listing.ts";
const apiUrl = import.meta.env.VITE_API_URL;


export const listingService = {
    // Get all listings
    getListings: async (startDate?: string | null, endDate?: string | null, query?: string | null, minPrice?: number, maxPrice?: number, amenities?: string[]): Promise<Listing[]> => {
        let url = `${apiUrl}/listings`;

        if (startDate || endDate || query || minPrice || maxPrice) {
            url = `${url}?`
            url = query ? `${url}&query=${query}` : url;
            url = startDate ? `${url}&start=${startDate}` : url;
            url = endDate ? `${url}&end=${endDate}` : url;
            url = minPrice ? `${url}&min=${minPrice}` : url;
            url = maxPrice ? `${url}&max=${maxPrice}` : url;
        }

        const { data } = await axios.get<Listing[]>(url);
        return data;
    },
    getListing: async (id: string): Promise<Listing> => {
        const { data } = await axios.get<Listing>(`${apiUrl}/listings/${id}`);
        return data;
    },
    deleteListing: async (id: number): Promise<any> => {
        const { data } = await axios.delete<any>(`${apiUrl}/listings/${id}`);
        return data;
    },
    addListing: async (payload: Listing): Promise<any> => {
        const { data } = await axios.post<any>(`${apiUrl}/listings`, payload);

        return data;
    },
    updateListing: async (payload: Listing): Promise<any> => {
        const { data } = await axios.put(`${apiUrl}/listings`, payload);

        return data;
    },
    getBookingListing: async (bookingId: number): Promise<Listing> => {
        const { data } = await axios.get<Listing>(`${apiUrl}/listings?bookingId=${bookingId}`);
        return data;
    },
    getUserListings: async (userId: number): Promise<Listing[]> => {
        const { data } = await axios.get<Listing[]>(`${apiUrl}/listings?userId=${userId}`);
        return data;
    },
    getListingsPrices: async (): Promise<number[]> => {
        const { data } = await axios.get<number[]>(`${apiUrl}/listings/prices`);
        return data;
    },
}