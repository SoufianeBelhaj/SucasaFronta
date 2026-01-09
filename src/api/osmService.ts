import axios from "axios";
import type { OSMObject } from "../types/osmObject";
import type { OSMReverseObject } from "../types/osmReverseObject";

const apiUrl = import.meta.env.VITE_EXT_API_URL;

export const osmService = {
    getAddress: async (q: string): Promise<OSMObject[]> => {
        const { data } = await axios.get<OSMObject[]>(`${apiUrl}/search?format=jsonv2&q=${encodeURIComponent(q)}`);
        return data;
    },
    getAddressReverse: async (lat: number, lng: number): Promise<OSMReverseObject> => {
        const { data } = await axios.get<OSMReverseObject>(`${apiUrl}/reverse?format=jsonv2&lat=${lat}&lon=${lng}`);
        return data;
    },
}