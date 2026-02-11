import type { QueryFunctionContext } from "@tanstack/react-query";
import { LogementService } from "../api/LogementService";

export const LogementQuery = (
    address?: string | null,
    startDate?: string | null,
    endDate?: string | null,
    minPrice?: number,
    maxPrice?: number,
    amenities?: number[]
) => ({
    queryKey: ["listings", address, startDate, endDate, minPrice, maxPrice, amenities] as const,
    queryFn: async ({ queryKey }: QueryFunctionContext<readonly ["listings", string | null | undefined, string | null | undefined, string | null | undefined, number | undefined, number | undefined, number[] | undefined]>) => {
        const [, address, startDate, endDate, minPrice, maxPrice, amenities] = queryKey;
        return LogementService.getListings(
            startDate,
            endDate,
            address,
            minPrice,
            maxPrice,
            amenities
        );
    },
});
