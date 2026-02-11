import { LogementService } from "../api/LogementService";
import type { Logement } from "../types/Logement";

export const addLogementMutation = () => ({
    mutationFn: async (payload: { listing: Logement; userId: number; typeId: number }) => {
        return LogementService.addListing(payload.listing, payload.userId, payload.typeId);
    },
});

