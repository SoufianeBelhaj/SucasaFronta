import type { QueryFunctionContext } from "@tanstack/react-query";
import { listingService } from "../api/listingService";

export const listingInfoQuery = (id: string) => ({
    queryKey: ['listings', id] as const,
    queryFn: async ({ queryKey }: QueryFunctionContext<readonly ['listings', string]>) => {
        const [, id] = queryKey;
        return listingService.getListing(id);
    }
});