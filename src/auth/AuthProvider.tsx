import { userInfosQuery } from "../queries/userInfoQuery";
import { useQuery } from "@tanstack/react-query";
import AuthContext from "./AuthContext";
import type { ReactNode } from "react";

interface AuthProviderProps {
    children: ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
    const { isPending, error, data: user } = useQuery(userInfosQuery());

    return (
        <AuthContext.Provider value={{ user, isPending, error }}>
            {children}
        </AuthContext.Provider>
    );
}