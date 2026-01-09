import { listingService } from "../api/listingService";
import type { Listing } from "../types/listing";

export const updateListingMutation = () => ({
    mutationFn: async (payload: Listing) => {
        return listingService.updateListing(payload);
    },
});
