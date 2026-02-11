import axios from "axios";
import type { Reservation} from "../types/Reservation";
import type {ReservationCreateRequest} from "../types/ReservationCreateRequest";

const apiUrl = import.meta.env.VITE_API_URL;

export const bookingsService = {
    getAllReservations: async (): Promise<Reservation[]> => {
        const { data } = await axios.get<Reservation[]>(`${apiUrl}/api/reservations`);
        return data;
    },

    getBooking: async (bookingId: number): Promise<Reservation> => {
        const { data } = await axios.get<Reservation>(`${apiUrl}/api/reservations/${bookingId}`);
        return data;
    },

    getUserBookings: async (userId: number): Promise<Reservation[]> => {
        const { data } = await axios.get<Reservation[]>(`${apiUrl}/api/reservations/utilisateur/${userId}`);
        return data;
    },

    getListingBookings: async (listingId: number): Promise<Reservation[]> => {
        const { data } = await axios.get<Reservation[]>(`${apiUrl}/api/reservations/logement/${listingId}`);
        return data;
    },

    checkAvailability: async (logementId: number, dateDeb: string, dateFin: string): Promise<boolean> => {
        const { data } = await axios.get<boolean>(
            `${apiUrl}/api/reservations/check-availability`,
            { params: { logementId, dateDeb, dateFin } }
        );
        return data;
    },

    addBooking: async (userId: number, listingId: number, dateDebResv: string, dateFinResv: string): Promise<Reservation> => {
        const payload: ReservationCreateRequest = {
            dateDebResv,
            dateFinResv,
            utilisateur: { idUtilisateur: userId },
            logement: { idLogement: listingId }
        };
        const { data } = await axios.post<Reservation>(`${apiUrl}/api/reservations`, payload);
        return data;
    },

    updateBooking: async (id: number, dateDebResv: string, dateFinResv: string, userId: number, listingId: number): Promise<Reservation> => {
        const payload: ReservationCreateRequest = {
            dateDebResv,
            dateFinResv,
            utilisateur: { idUtilisateur: userId },
            logement: { idLogement: listingId }
        };
        const { data } = await axios.put<Reservation>(`${apiUrl}/api/reservations/${id}`, payload);
        return data;
    },

    cancelBooking: async (id: number): Promise<void> => {
        await axios.delete(`${apiUrl}/api/reservations/${id}`);
    }
};