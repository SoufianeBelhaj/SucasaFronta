import type {Utilisateur} from "./Utilisateur.ts";
import type {LogementSimpleDTO} from "./LogementSimpleDTO.ts";

export interface Reservation {
    idReservation: number;
    dateDebResv: string; // ISO date string YYYY-MM-DD
    dateFinResv: string; // ISO date string YYYY-MM-DD
    totalPrice: number;
    status: string;
    utilisateur?: Utilisateur; // Fixed: was "User"
    logement?: LogementSimpleDTO;
}