import { listingService } from "../api/listingService";

export const listingsPricesQuery = () => ({
    queryKey: ['listingsPrices'] as const,
    queryFn: async () => {
        return listingService.getListingsPrices();
    }
});