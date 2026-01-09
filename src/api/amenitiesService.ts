import axios from "axios";
import type { Amenity } from "../types/amenity";
const apiUrl = import.meta.env.VITE_API_URL;

interface RawAmenity {
    id: number;
    value: string;
    display_name: string;
}

export const amenitiesService = {
    getAmenities: async (): Promise<Amenity[]> => {
        const { data } = await axios.get<RawAmenity[]>(`${apiUrl}/amenities`);
        return data.map((item) => ({
            id: item.id,
            value: item.value,
            displayName: item.display_name,
        }));
    },
}