import { amenitiesService } from "../api/amenitiesService";

export const amenitiesQuery = () => ({
    queryKey: ['amenities'] as const,
    queryFn: async () => {
        return amenitiesService.getAmenities();
    }
});