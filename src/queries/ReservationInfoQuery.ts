import type { QueryFunctionContext } from "@tanstack/react-query";
import { bookingsService } from "../api/ReservationService";

export const ReservationInfoQuery = (bookingId: number) => ({
    queryKey: ['bookings', bookingId] as const,
    queryFn: async ({ queryKey }: QueryFunctionContext<readonly ['bookings', number]>) => {
        const [, bookingId] = queryKey;
        return bookingsService.getBooking(bookingId);
    }
});

