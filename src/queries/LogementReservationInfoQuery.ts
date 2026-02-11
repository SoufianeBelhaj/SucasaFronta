import type { QueryFunctionContext } from "@tanstack/react-query";
import { bookingsService } from "../api/ReservationService";

let listingId;
export const LogementReservationInfoQuery = (idLogement: number) => ({
    queryKey: ['listingbookings', idLogement] as const,
    queryFn: async ({ queryKey }: QueryFunctionContext<readonly ['listingbookings', number]>) => {
        const [, listingId] = queryKey;
        return bookingsService.getListingBookings(listingId);
    }
});
