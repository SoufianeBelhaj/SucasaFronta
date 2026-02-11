// AuthProvider.tsx
import { UtilisateurInfosQuery } from "../queries/UtilisateurInfoQuery";
import { useQuery } from "@tanstack/react-query";
import AuthContext from "./AuthContext";
import type { ReactNode } from "react";

interface AuthProviderProps {
    children: ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
    const { isPending, error, data: user } = useQuery(UtilisateurInfosQuery());

    return (
        <AuthContext.Provider value={{
            user: user || null, // Ensure it's null instead of undefined
            isPending,
            error
        }}>
            {children}
        </AuthContext.Provider>
    );
}