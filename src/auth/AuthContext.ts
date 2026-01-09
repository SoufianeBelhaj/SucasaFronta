import { createContext } from "react";
import type { User } from "../types/user";

export interface AuthContextType {
    user: User | undefined;
    isPending: boolean;
    error: Error | null;
}

const AuthContext = createContext<AuthContextType | null>(null);

export default AuthContext;
