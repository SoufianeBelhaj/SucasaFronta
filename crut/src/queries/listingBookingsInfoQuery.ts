import type { QueryFunctionContext } from "@tanstack/react-query";
import { bookingsService } from "../api/bookingsService";

export const listingBookingsInfoQuery = (listingId: number, status?: string) => ({
    queryKey: ['listingbookingsinfo', listingId, status] as const,
    queryFn: async ({ queryKey }: QueryFunctionContext<readonly ['listingbookingsinfo', number, string | undefined]>) => {
        const [, listingId, status] = queryKey;
        return bookingsService.getListingBookings(listingId, status);
    }
});