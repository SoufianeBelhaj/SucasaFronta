import axios from "axios";
import type { User } from "../types/user.ts";

const baseUrl = 'http://localhost:8080/api';

export const userService = {
    // Get current user
    getUser: async (): Promise<User> => {
        const { data } = await axios.get<User>(`${baseUrl}/user`);
        return data;
    },
    getUserById: async (id: number | null | undefined): Promise<User> => {
        const { data } = await axios.get<User>(`${baseUrl}/user/${id}`);
        return data;
    },
}