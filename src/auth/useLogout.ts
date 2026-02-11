import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "../api/AuthService";

export function useLogout() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async () => {
            // Call the backend logout endpoint
            return authService.logout();
        },
        onSuccess: () => {
            // Clear user data from localStorage
            localStorage.removeItem('user');

            // Update the query cache to set user to null
            queryClient.setQueryData(['user'], null);

            // Optional: Invalidate other queries that depend on authentication
            queryClient.invalidateQueries();
        },
        onError: (error) => {
            console.error('Logout error:', error);
            // Even if backend fails, clear local data
            localStorage.removeItem('user');
            queryClient.setQueryData(['user'], null);
        }
    });
}