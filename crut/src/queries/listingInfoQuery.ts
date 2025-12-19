import type { QueryFunctionContext } from "@tanstack/react-query";
import { listingService } from "../api/listingService";

export const listingInfoQuery = (id: number) => ({
    queryKey: ['listinginfo', id] as const,
    queryFn: async ({ queryKey }: QueryFunctionContext<readonly ['listinginfo', number]>) => {
        const [, id] = queryKey;
        return listingService.getListing(id);
    }
});