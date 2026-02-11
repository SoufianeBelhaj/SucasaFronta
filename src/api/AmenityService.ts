import axios from "axios";
import type { Amenity } from "../types/Amenity";
const apiUrl = import.meta.env.VITE_API_URL;

export const AmenityService = {
    getAmenities: async (): Promise<Amenity[]> => {
        const { data } = await axios.get<Amenity[]>(`${apiUrl}/api/amenities`);
        return data;
    },
    
    getAmenityById: async (id: number): Promise<Amenity> => {
        const { data } = await axios.get<Amenity>(`${apiUrl}/api/amenities/${id}`);
        return data;
    },
    
    createAmenity: async (amenity: Omit<Amenity, 'idAmenity'>): Promise<Amenity> => {
        const { data } = await axios.post<Amenity>(`${apiUrl}/api/amenities`, amenity);
        return data;
    },
    
    deleteAmenity: async (id: number): Promise<void> => {
        await axios.delete(`${apiUrl}/api/amenities/${id}`);
    }
};
