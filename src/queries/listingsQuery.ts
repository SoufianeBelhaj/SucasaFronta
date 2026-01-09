import type { QueryFunctionContext } from "@tanstack/react-query";
import { listingService } from "../api/listingService";

export const listingsQuery = (
    address?: string | null,
    startDate?: string | null,
    endDate?: string | null,
    minPrice?: string | null,
    maxPrice?: string | null,
    amenities?: string[] | null
) => ({
    queryKey: ["listings", address, startDate, endDate, minPrice, maxPrice, amenities],
    queryFn: async ({ queryKey }: QueryFunctionContext<any>) => {
        const [, address, startDate, endDate, minPrice, maxPrice, amenities] = queryKey;
        return listingService.getListings(
            startDate,
            endDate,
            address,
            minPrice,
            maxPrice,
            amenities
        );
    },
});