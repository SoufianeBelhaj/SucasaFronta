import type { QueryFunctionContext } from "@tanstack/react-query";
import { listingService } from "../api/listingService";

export const userListingsInfoQuery = (userId: number) => ({
    queryKey: ['userlistings', userId] as const,
    queryFn: async ({ queryKey }: QueryFunctionContext<readonly ['userlistings', number]>) => {
        const [, userId] = queryKey;
        return listingService.getUserListings(userId);
    }
});