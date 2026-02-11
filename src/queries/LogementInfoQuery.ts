import type { QueryFunctionContext } from "@tanstack/react-query";
import { LogementService } from "../api/LogementService";

export const LogementInfoQuery = (id: string) => ({
    queryKey: ['listings', id] as const,
    queryFn: async ({ queryKey }: QueryFunctionContext<readonly ['listings', string]>) => {
        const [, id] = queryKey;
        return LogementService.getListing(id);
    }
});
