import { bookingsService } from "../api/ReservationService";

export const addReservationMutation = () => ({
    mutationFn: async (payload: { userId: number; listingId: number; dateDebResv: string; dateFinResv: string }) => {
        return bookingsService.addBooking(payload.userId, payload.listingId, payload.dateDebResv, payload.dateFinResv);
    },
});
