import axios from "axios";
import type { User } from "../types/user.ts";
const apiUrl = import.meta.env.VITE_API_URL;

export const userService = {
    // Get current user
    getUser: async (): Promise<User> => {
        const { data } = await axios.get<User>(`${apiUrl}/user`);
        return data;
    },
    getUserById: async (id: number | null | undefined): Promise<User> => {
        const { data } = await axios.get<User>(`${apiUrl}/user/${id}`);
        return data;
    },
}