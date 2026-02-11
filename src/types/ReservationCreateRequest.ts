export interface ReservationCreateRequest {
    dateDebResv: string;
    dateFinResv: string;
    utilisateur: {
        idUtilisateur: number;
    };
    logement: {
        idLogement: number;
    };
}

