import axios from "axios";
import type { Utilisateur } from "../types/Utilisateur.ts";
const apiUrl = import.meta.env.VITE_API_URL;

export const UtilisateurService = {
    getAllUsers: async (): Promise<Utilisateur[]> => {
        const { data } = await axios.get<Utilisateur[]>(`${apiUrl}/api/utilisateurs`);
        return data;
    },

    getUser: async (): Promise<Utilisateur> => {
        // Get user from localStorage since backend doesn't maintain sessions
        const userStr = localStorage.getItem('user');
        if (!userStr) {
            throw new Error('Aucun utilisateur connecté');
        }
        const loginResponse = JSON.parse(userStr);
        // Convert LoginResponse to Utilisateur format
        return {
            idUtilisateur: loginResponse.idUtilisateur,
            nomUtilisateur: loginResponse.nomUtilisateur,
            prenomUtilisateur: loginResponse.prenomUtilisateur,
            email: loginResponse.email,
            numTelephone: loginResponse.numTelephone,
            country: loginResponse.country || '',
            isVerified: false,
            typeUtilisateur: loginResponse.role
        };
    },

    getUserById: async (id: number): Promise<Utilisateur> => {
        const { data } = await axios.get<Utilisateur>(`${apiUrl}/api/utilisateurs/${id}`);
        return data;
    },

    getUserByEmail: async (email: string): Promise<Utilisateur> => {
        const { data } = await axios.get<Utilisateur>(`${apiUrl}/api/utilisateurs/email/${email}`);
        return data;
    },

    createUser: async (user: Partial<Utilisateur>): Promise<Utilisateur> => {
        const { data } = await axios.post<Utilisateur>(`${apiUrl}/api/utilisateurs`, user);
        return data;
    },

    updateUser: async (id: number, user: Partial<Utilisateur>): Promise<Utilisateur> => {
        const { data } = await axios.put<Utilisateur>(`${apiUrl}/api/utilisateurs/${id}`, user);
        return data;
    },

    deleteUser: async (id: number): Promise<void> => {
        await axios.delete(`${apiUrl}/api/utilisateurs/${id}`);
    }
};