import axios from "axios";
import type { Logement } from "../types/Logement";

const apiUrl = import.meta.env.VITE_API_URL;

// Map typeId to enum string values expected by backend
const TYPE_ID_TO_ENUM: Record<number, string> = {
    1: "SOLO",
    2: "COLOC",
    3: "FAMILLE"
}
export const LogementService = {
    getListings: async (
        startDate?: string | null,
        endDate?: string | null,
        query?: string | null,
        minPrice?: number,
        maxPrice?: number,
        amenities?: number[]
    ): Promise<Logement[]> => {
        let url = `${apiUrl}/api/logements`;
        const params: string[] = [];

        if (query) params.push(`query=${encodeURIComponent(query)}`);
        if (startDate) params.push(`start=${startDate}`);
        if (endDate) params.push(`end=${endDate}`);
        if (minPrice !== undefined) params.push(`min=${minPrice}`);
        if (maxPrice !== undefined) params.push(`max=${maxPrice}`);
        if (amenities && amenities.length > 0) {
            params.push(`amenities=${amenities.join(',')}`);
        }

        if (params.length > 0) {
            url += '?' + params.join('&');
        }

        const { data } = await axios.get<Logement[]>(url);
        return data;
    },

    getListing: async (id: string | number): Promise<Logement> => {
        const { data } = await axios.get<Logement>(`${apiUrl}/api/logements/${id}`);
        return data;
    },

    getUserListings: async (userId: number): Promise<Logement[]> => {
        const { data } = await axios.get<Logement[]>(`${apiUrl}/api/logements/bailleur/${userId}`);
        return data;
    },

    getListingsByPriceRange: async (minPrice?: number, maxPrice?: number): Promise<Logement[]> => {
        if (maxPrice) {
            const { data } = await axios.get<Logement[]>(`${apiUrl}/api/logements/prix-max/${maxPrice}`);
            return data;
        }
        return await LogementService.getListings();
    },

    getListingsBySurface: async (surface: number): Promise<Logement[]> => {
        const { data } = await axios.get<Logement[]>(`${apiUrl}/api/logements/surface-min/${surface}`);
        return data;
    },

    addListing: async (listing: Logement, userId: number, typeId: number): Promise<Logement> => {
        const payload = {
            title: listing.title,
            description: listing.description,
            image: listing.image,
            images: listing.images,
            price: listing.price,
            guests: listing.guests,
            bedrooms: listing.bedrooms,
            bathrooms: listing.bathrooms,
            lat: listing.lat,
            lon: listing.lon,
            country: listing.country,
            city: listing.city,
            town: listing.town,
            village: listing.village,
            road: listing.road,
            number: listing.number,
            postcode: listing.postcode,
            typeLogement: TYPE_ID_TO_ENUM[typeId], // Convert ID to enum string
            bailleur: { idUtilisateur: userId },
            amenities: listing.amenities?.map(amenity => ({
                idAmenity: amenity.idAmenity
            }))
        };

        const { data } = await axios.post<Logement>(`${apiUrl}/api/logements`, payload);
        return data;
    },

    updateListing: async (id: number, listing: Logement, userId: number, typeId: number): Promise<Logement> => {
        const payload = {
            title: listing.title,
            description: listing.description,
            image: listing.image,
            images: listing.images,
            price: listing.price,
            guests: listing.guests,
            bedrooms: listing.bedrooms,
            bathrooms: listing.bathrooms,
            lat: listing.lat,
            lon: listing.lon,
            country: listing.country,
            city: listing.city,
            town: listing.town,
            village: listing.village,
            road: listing.road,
            number: listing.number,
            postcode: listing.postcode,
            typeLogement: TYPE_ID_TO_ENUM[typeId], // Convert ID to enum string
            bailleur: { idUtilisateur: userId },
            amenities: listing.amenities?.map(amenity => ({
                idAmenity: amenity.idAmenity
            }))
        };

        const { data } = await axios.put<Logement>(`${apiUrl}/api/logements/${id}`, payload);
        return data;
    },

    deleteListing: async (id: number): Promise<void> => {
        await axios.delete(`${apiUrl}/api/logements/${id}`);
    },

    getListingsPrices: async (): Promise<number[]> => {
        const listings = await LogementService.getListings();
        return listings
            .map(l => l.price || 0)
            .filter(p => p > 0)
            .sort((a, b) => a - b);
    }
};