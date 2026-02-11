import { bookingsService } from "../api/ReservationService";

export const updateReservationMutation = () => ({
    mutationFn: async (payload: { id: number; dateDebResv: string; dateFinResv: string; userId: number; listingId: number }) => {
        return bookingsService.updateBooking(payload.id, payload.dateDebResv, payload.dateFinResv, payload.userId, payload.listingId);
    },
});
