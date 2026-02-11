import { LogementService } from "../api/LogementService";
import type { Logement } from "../types/Logement";

export const updateLogementMutation = () => ({
    mutationFn: async (payload: { id: number; listing: Logement; userId: number; typeId: number }) => {
        return LogementService.updateListing(payload.id, payload.listing, payload.userId, payload.typeId);
    },
});
