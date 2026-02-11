import type { QueryFunctionContext } from "@tanstack/react-query";
import { osmService } from "../api/osmService";

export const osmAddressQuery = (q: string) => ({
    queryKey: ['osmAddress', q] as const,
    queryFn: async ({ queryKey }: QueryFunctionContext<readonly [string, string]>) => {
        const [, q] = queryKey;
        return osmService.getAddress(q);
    }
});
