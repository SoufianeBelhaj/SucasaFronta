import type { QueryFunctionContext, QueryKey } from "@tanstack/react-query";
import { bookingsService } from "../api/bookingsService";

export const bookingInfoQuery = (bookingId: number) => ({
    queryKey: ['bookings', bookingId] as const,
    queryFn: async ({ queryKey }: QueryFunctionContext<readonly ['bookings', number]>) => {
        const [, bookingId] = queryKey;
        return bookingsService.getBooking(bookingId);
    }
});