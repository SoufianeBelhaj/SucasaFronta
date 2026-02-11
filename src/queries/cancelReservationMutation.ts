import { bookingsService } from "../api/ReservationService";

export const cancelReservationMutation = () => ({
    mutationFn: async (bookingId: number) => {
        return bookingsService.cancelBooking(bookingId);
    },
});

