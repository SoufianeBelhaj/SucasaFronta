import axios from "axios";
import type { TypeLogement } from "../types/TypeLogement";
const apiUrl = import.meta.env.VITE_API_URL;

export const TypeLogementService = {
    getAllTypesLogements: async (): Promise<TypeLogement[]> => {
        const { data } = await axios.get<TypeLogement[]>(`${apiUrl}/api/types-logements`);
        return data;
    },
    
    getTypeLogementById: async (id: number): Promise<TypeLogement> => {
        const { data } = await axios.get<TypeLogement>(`${apiUrl}/api/types-logements/${id}`);
        return data;
    },
    
    getTypeLogementByType: async (typeLog: string): Promise<TypeLogement> => {
        const { data } = await axios.get<TypeLogement>(`${apiUrl}/api/types-logements/type/${typeLog}`);
        return data;
    },
    
    createTypeLogement: async (typeLogement: Omit<TypeLogement, 'idType'>): Promise<TypeLogement> => {
        const { data } = await axios.post<TypeLogement>(`${apiUrl}/api/types-logements`, typeLogement);
        return data;
    },
    
    updateTypeLogement: async (id: number, typeLogement: TypeLogement): Promise<TypeLogement> => {
        const { data } = await axios.put<TypeLogement>(`${apiUrl}/api/types-logements/${id}`, typeLogement);
        return data;
    },
    
    deleteTypeLogement: async (id: number): Promise<void> => {
        await axios.delete(`${apiUrl}/api/types-logements/${id}`);
    }
};
