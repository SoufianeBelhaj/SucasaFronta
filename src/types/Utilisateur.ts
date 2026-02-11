export interface Utilisateur {
    idUtilisateur: number;
    nomUtilisateur: string;
    prenomUtilisateur: string;
    email: string;
    numTelephone: string;
    country: string;
    isVerified: boolean;
    typeUtilisateur?: string;
}

