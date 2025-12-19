import type { QueryFunctionContext } from "@tanstack/react-query";
import { bookingsService } from "../api/bookingsService";

export const bookingInfoQuery = (bookingId: number) => ({
    queryKey: ['bookinginfo', bookingId],
    queryFn: async ({ queryKey }: QueryFunctionContext<['bookinginfo', number | null | undefined]>) => {
        const [, bookingId] = queryKey;
        return bookingsService.getBooking(bookingId);
    }
});