import { userInfosQuery } from "../queries/userInfoQuery";
import { useQuery } from "@tanstack/react-query";
import AuthContext from "./AuthContext";

export default function AuthProvider({ children }) {
    const { isPending, error, data: user } = useQuery(userInfosQuery());

    return (
        <AuthContext.Provider value={{ user, isPending, error }}>
            {children}
        </AuthContext.Provider>
    );
}