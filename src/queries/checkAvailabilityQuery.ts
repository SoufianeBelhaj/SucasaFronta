import { bookingsService } from "../api/ReservationService";

export const checkAvailabilityQuery = (logementId: number, dateDeb: string, dateFin: string) => ({
    queryKey: ['availability', logementId, dateDeb, dateFin] as const,
    queryFn: async () => {
        return bookingsService.checkAvailability(logementId, dateDeb, dateFin);
    }
});
