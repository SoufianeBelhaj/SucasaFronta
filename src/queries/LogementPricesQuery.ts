import { LogementService } from "../api/LogementService";

export const LogementPricesQuery = () => ({
    queryKey: ['listingsPrices'] as const,
    queryFn: async () => {
        return LogementService.getListingsPrices();
    }
});
