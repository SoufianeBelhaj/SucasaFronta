// AuthContext.ts
import { createContext } from "react";
import type { Utilisateur } from "../types/Utilisateur.ts";

export interface AuthContextType {
    error: Error | null;
    isPending: boolean;
    user: Utilisateur | null; // Changed from undefined to null for consistency
}

const AuthContext = createContext<AuthContextType | null>(null);

export default AuthContext;