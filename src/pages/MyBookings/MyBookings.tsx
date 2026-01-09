import BookingCard from "../../components/BookingCard/BookingCard";
import "./mybookings.css";
import { useQueries, useQuery } from "@tanstack/react-query";
import { userBookingsInfo } from "../../queries/userBookingsQuery";
import useAuth from "../../auth/useAuth";
import { bookingsService } from "../../api/bookingsService";
import { listingService } from "../../api/listingService";
import type { Booking } from "../../types/booking";
import { listingInfoQuery } from "../../queries/listingInfoQuery";

const MyBookings = () => {
  const { user } = useAuth();
  const { data: bookings, isLoading } = useQuery({ ...userBookingsInfo(user?.id), enabled: !!user });

  const { data: listings, pending } = useQueries({
    queries: bookings ? bookings.map((booking) => ({ ...listingInfoQuery(booking.listingId), enabled: !!booking })) : [],
    combine: (results) => (
      {
        data: results.map((result) => result.data),
        pending: results.some((result) => result.isPending),
      }
    ),
  });

  if (isLoading) return <p>Chargement...</p>;

  return (
    <div className="my-bookings-container">
      <h1>Mes Réservations</h1>

      <div className="grid">
        {!isLoading && !pending ? Array.from({ length: bookings?.length }, (_, i) => (
          <BookingCard
            id={bookings[i].id}
            images={listings[i]?.image}
            title={listings[i]?.title}
            location={listings[i]?.location}
            startDate={bookings[i].start}
            endDate={bookings[i].end}
            status={bookings[i].status}
          />
        )) : "No data"}
      </div>

    </div>
  );
};

export default MyBookings;

