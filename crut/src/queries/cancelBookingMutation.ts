import { bookingsService } from "../api/bookingsService";

export const cancelBookingMutation = () => ({
    mutationFn: async (bookingId: string) => {
        return bookingsService.cancelBooking(bookingId);
    },
});
