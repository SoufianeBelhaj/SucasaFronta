import type { QueryFunctionContext } from "@tanstack/react-query";
import { listingService } from "../api/listingService";

export const userListingsInfoQuery = (userId: number) => ({
    queryKey: ['userlistingsinfo', userId],
    queryFn: async ({ queryKey }: QueryFunctionContext<['userlistingsinfo', number | null | undefined]>) => {
        const [, userId] = queryKey;
        return listingService.getUserListings(userId);
    }
});