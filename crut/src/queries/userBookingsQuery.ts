import type { QueryFunctionContext } from "@tanstack/react-query";
import { bookingsService } from "../api/bookingsService";

export const userBookingsInfo = (userId: number) => ({
    queryKey: ['userbookinginfo', userId],
    queryFn: async ({ queryKey }: QueryFunctionContext<['userbookinginfo', number | null | undefined]>) => {
        const [, userId] = queryKey;
        return bookingsService.getUserBookings(userId);
    }
});