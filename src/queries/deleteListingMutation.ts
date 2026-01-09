import { listingService } from "../api/listingService";

export const deleteListingMutation = () => ({
    mutationFn: async (id: number) => {
        return listingService.deleteListing(id);
    },
});
