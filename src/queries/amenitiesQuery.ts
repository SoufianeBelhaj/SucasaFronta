import { AmenityService } from "../api/AmenityService";

export const amenitiesQuery = () => ({
    queryKey: ['amenities'] as const,
    queryFn: async () => {
        return AmenityService.getAmenities();
    }
});
