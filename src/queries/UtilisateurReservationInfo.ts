import type { QueryFunctionContext } from "@tanstack/react-query";
import { bookingsService } from "../api/ReservationService";

export const UtilisateurReservationInfo = (userId: number) => ({
    queryKey: ['userbookings', userId] as const,
    queryFn: async ({ queryKey }: QueryFunctionContext<readonly ['userbookings', number]>) => {
        const [, userId] = queryKey;
        return bookingsService.getUserBookings(userId);
    }
});

