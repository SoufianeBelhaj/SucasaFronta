import { bookingsService } from "../api/bookingsService";

export const cancelBookingMutation = () => ({
    mutationFn: async (bookingId: number) => {
        return bookingsService.cancelBooking(bookingId);
    },
});
