import type { QueryFunctionContext } from "@tanstack/react-query";
import { bookingsService } from "../api/bookingsService";

export const userBookingsInfo = (userId: number) => ({
    queryKey: ['userbookings', userId],
    queryFn: async ({ queryKey }: QueryFunctionContext<['userbookings', number]>) => {
        const [, userId] = queryKey;
        return bookingsService.getUserBookings(userId);
    }
});