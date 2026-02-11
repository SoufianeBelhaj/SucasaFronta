import type { QueryFunctionContext } from "@tanstack/react-query";
import { LogementService } from "../api/LogementService";

export const UtilisateurLogementInfoQuery = (userId: number) => ({
    queryKey: ['userlistings', userId] as const,
    queryFn: async ({ queryKey }: QueryFunctionContext<readonly ['userlistings', number]>) => {
        const [, userId] = queryKey;
        return LogementService.getUserListings(userId);
    }
});

