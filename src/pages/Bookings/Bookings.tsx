import React, { useCallback, useState } from "react";
import { useLoaderData, type LoaderFunctionArgs, type ActionFunctionArgs, useSubmit, redirect } from "react-router-dom";
import type { QueryClient } from "@tanstack/react-query";
import { Clipboard as ClipboardIcon } from "lucide-react";
import DatePicker, { type DateRange } from "../../components/DatePicker/DatePicker.tsx";
import ImageCarousel from "../../components/ImageCarousel/ImageCarousel.tsx";
import BookingForm from "../../components/BookingForm/BookingForm.tsx";
import Snackbar from "../../components/Snackbar/Snackbar.tsx";
import LoadingPopup from "../../components/LoadingPopup/LoadingPopup.tsx";
import type { User } from "../../types/user.ts";
import type { Listing } from "../../types/listing.ts";
import type { Booking as Bookings } from "../../types/booking.ts";
import { userInfosQuery } from "../../queries/userInfoQuery.ts";
import { listingInfoQuery } from "../../queries/listingInfoQuery.ts";
import { listingBookingsInfoQuery } from "../../queries/listingBookingsInfoQuery.ts";
import { listingService } from "../../api/listingService.ts";
import "./bookings.css";

interface LoaderData { user?: User; listing?: Listing; bookings?: Bookings[]; };

export async function loader({ params }: LoaderFunctionArgs, queryClient: QueryClient): Promise<LoaderData> {
  const { id } = params;
  const requests = [];
  const query1 = userInfosQuery();
  requests.push((queryClient.getQueryData(query1.queryKey) ?? (await queryClient.fetchQuery(query1))));
  if (id) {
    const listingId = parseInt(id);
    const query2 = listingInfoQuery(listingId);
    const query3 = listingBookingsInfoQuery(listingId);

    requests.push((queryClient.getQueryData(query2.queryKey) ?? (await queryClient.fetchQuery(query2))));
    requests.push((queryClient.getQueryData(query3.queryKey) ?? (await queryClient.fetchQuery(query3))));
  }

  const [user, listing, bookings] = await Promise.all(requests);

  let returnValue = {};

  if (user) returnValue = { user };
  if (listing) returnValue = { ...returnValue, listing };
  if (bookings) returnValue = { ...returnValue, bookings };

  return returnValue;
};

export async function action({ request }: ActionFunctionArgs, queryClient: QueryClient) {
  const formData = await request.formData();
  const payload = Object.fromEntries(formData) as unknown as BookingPayload & FormDataType & DateRange;
  const { data, status } = await listingService.addBooking(payload);
  if (status === 201)
    return redirect(`/booking/confirmation/${data.id}`);
  return;
}

export interface BookingPayload {
  userId: number;
  listingId: number;
}

export interface FormDataType {
  firstname: string | undefined;
  lastname: string | undefined;
  email: string | undefined;
  country: string | undefined;
  phone: string | undefined;
}

function Bookings() {
  const data = useLoaderData() as LoaderData;
  if (!data) return null;
  const { user, listing, bookings } = data;
  const [loading, setLoading] = useState(false);
  const [range, setRange] = useState<DateRange>({ start: "", end: "" });
  const [formData, setFormData] = useState<FormDataType>({
    firstname: user?.fName,
    lastname: user?.lName,
    email: user?.email,
    country: user?.country,
    phone: user?.phoneNum,
  });
  const [duration, setDuration] = useState<number>(0);
  const [open, setOpen] = useState<boolean>(false);
  const submit = useSubmit();

  const submitCallBackFunc = useCallback(() => {
    setLoading(true);
    submit({ userId: user?.id, listingId: listing?.id, ...range }, { method: "post" });
  },
    [user,
      user?.id,
      listing,
      listing?.id,
      range
    ])

  const bookedDates = bookings?.map<DateRange>((b: Bookings) => ({ start: b.start, end: b.end }));
  const disableSubmit = !range || !range.start || !range.end || range.start === "" || range.end === "";

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    setOpen(true);
  };

  const handleUserInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleChange = (value: DateRange) => {
    setRange(value);

    if (value && value.start && value.end && value.start !== "" && value.end !== "") {
      const toDays = 1000 * 60 * 60 * 24;
      const startDate = new Date(value.start);
      const endDate = new Date(value.end);
      const millisDuration = endDate.getTime() - startDate.getTime();

      setDuration(millisDuration / toDays);
    }
  }

  if (!listing) return <p>Erreur : logement introuvable.</p>;

  return (
    <div className="container">
      <LoadingPopup open={loading} />
      <div className="left-container">
        <div className="reservation-info">

          <ImageCarousel
            images={[
              listing.image,
            ]}
          />

          <div className="reservation-summary-container">
            <h4>{listing.title}</h4>
            <span className="location"
              onClick={() => copy(listing.location)}>
              {listing.location}
              <ClipboardIcon size={18} strokeWidth={1} />
            </span>
            <div className="reservation-dates">
              <div className="dates-row">
                <div>Arrivée:</div>
                <div>{range.start ? new Date(range.start).toDateString() : "-"}</div>
              </div>
              <div className="dates-row">
                <div>Départ:</div>
                <div>{range.end ?
                  new Date(range.end).toDateString() :
                  "-"
                }
                </div>
              </div>
            </div>
            {duration > 0 ? (
              <span className="info-badge">
                {(duration * listing.price).toLocaleString()} € total • {duration} nuits
              </span>
            ) : (
              <span className="info-badge" style={{ opacity: 0.6 }}>
                Sélectionnez vos dates
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="right-container">
        <section className="booking-section">
          <div className="datepicker-wrapper">
            <DatePicker
              value={range}
              onChange={handleChange}
              excludeDates={bookedDates}
            />
          </div>
        </section>

        <div className="divider" />

        <section className="user-section">
          <h4>Vos informations</h4>
          <BookingForm
            formData={formData}
            onChange={handleUserInfoChange}
          />
        </section>

        <button
          className={`booking-btn ${disableSubmit ? "disabled" : ""}`}
          onClick={submitCallBackFunc}
        >
          Confirmer
        </button>
      </div>
      <Snackbar
        message="Adresse copiée !"
        open={open}
        onClose={() => setOpen(false)}
      />
    </div >
  );
}

export default Bookings;
