import axios from "axios";
const apiUrl = import.meta.env.VITE_API_URL;

interface LoginRequest {
    email: string;
    password: string;
}

interface LoginResponse {
    idUtilisateur: number;
    nomUtilisateur: string;
    prenomUtilisateur: string;
    email: string;
    numTelephone: string;
    role: string;
}

interface RegisterRequest {
    nomUtilisateur: string;
    prenomUtilisateur: string;
    email: string;
    password: string;
    numTelephone: string;
    country: string;
    typeUtilisateur: {
        idType: number;
    };
}

export const authService = {
    login: async (credentials: LoginRequest): Promise<LoginResponse> => {
        const { data } = await axios.post<LoginResponse>(`${apiUrl}/api/auth/login`, credentials);
        return data;
    },
    
    register: async (userData: RegisterRequest): Promise<any> => {
        const { data } = await axios.post(`${apiUrl}/api/auth/register`, userData);
        return data;
    },
    
    verifyEmail: async (email: string): Promise<{ exists: boolean }> => {
        const { data } = await axios.get(`${apiUrl}/api/auth/verify-email/${email}`);
        return data;
    },
    
    logout: async (): Promise<any> => {
        const { data } = await axios.post(`${apiUrl}/api/auth/logout`);
        return data;
    }
};
