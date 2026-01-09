import { listingService } from "../api/listingService";
import type { Listing } from "../types/listing";

export const addListingMutation = () => ({
    mutationFn: async (payload: Listing) => {
        return listingService.addListing(payload);
    },
});
