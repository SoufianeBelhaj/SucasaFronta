import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { listingInfoQuery } from "../../queries/listingInfoQuery";
import useAuth from "../../auth/useAuth";
import BookingForm from "../../components/BookingForm/BookingForm";
import type { BookingFormData } from "../../types/bookingFormData";
import ImageCarousel from "../../components/ImageCarousel/ImageCarousel";
import styles from "./bookings.module.css";
import { useState, type FormEvent } from "react";
import { PayPalButtons } from "@paypal/react-paypal-js";

function Bookings() {
  const auth = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const { user } = auth ? auth : { user: null };
  const bookingFormData: BookingFormData | undefined = user ? {
    firstname: user.fName,
    lastname: user.lName,
    email: user.email,
    phone: user.phoneNum,
    country: user.country
  } : undefined;

  const listingId = searchParams ? searchParams.get("listingId") : undefined;
  const start = searchParams ? searchParams.get("start") : undefined;
  const end = searchParams ? searchParams.get("end") : undefined;

  const { data: listing, isLoading } = useQuery({ ...listingInfoQuery(listingId || ""), enabled: !!listingId });

  const diffTime = start && end ? Math.abs(new Date(end).getTime() - new Date(start).getTime()) : 0;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const totalPrice = listing ? listing.price * diffDays : 0;

  function handlePayment(formData: FormData) {
    console.log(formData)

    // fake success
    // navigate("/payment-success");
  }

  const handleCreateOrder = (data, actions) => {
    return actions.order.create({
      purchase_units: [{
        amount: {
          currency_code: "EUR",
          value: totalPrice.toFixed(2)
        }
      }]
    });
  }
  // const handleCreateOrder = async () => {
  //   try {
  //     const response = await fetch("http://localhost:8080/api/orders", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json", },
  //       // use the "body" param to optionally pass additional order information
  //       // like product ids and quantities
  //       body: JSON.stringify({
  //         cart: [
  //           {
  //             id: "YOUR_PRODUCT_ID",
  //             quantity: "YOUR_PRODUCT_QUANTITY",
  //           },
  //         ],
  //       }),
  //     });

  //     const orderData = await response.json();


  //     if (orderData.id) {

  //       console.log(orderData.id);

  //       return orderData.id;
  //     } else {
  //       const errorDetail = orderData?.details?.[0];
  //       const errorMessage = errorDetail
  //         ? `${errorDetail.issue} ${errorDetail.description} (${orderData.debug_id})`
  //         : JSON.stringify(orderData);
  //       throw new Error(errorMessage);
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     setMessage(`Could not initiate PayPal Checkout...${error}`);
  //   }
  // }

  const handleApprove = async (data, actions) => {

    try {
      const response = await fetch(`/api/orders/${data.orderID}/capture`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", },
        }
      );

      const orderData = await response.json();
      // Three cases to handle:
      //   (1) Recoverable INSTRUMENT_DECLINED -> call actions.restart()
      //   (2) Other non-recoverable errors -> Show a failure message
      //   (3) Successful transaction -> Show confirmation or thank you message

      const errorDetail = orderData?.details?.[0];

      if (errorDetail?.issue === "INSTRUMENT_DECLINED") {
        // (1) Recoverable INSTRUMENT_DECLINED -> call actions.restart()
        // recoverable state, per https://developer.paypal.com/docs/checkout/standard/customize/handle-funding-failures/

        return actions.restart();

      } else if (errorDetail) {
        // (2) Other non-recoverable errors -> Show a failure message

        throw new Error(`${errorDetail.description} (${orderData.debug_id})`);

      } else {
        // (3) Successful transaction -> Show confirmation or thank you message
        // Or go to another URL:  actions.redirect('thank_you.html');

        const transaction = orderData.purchase_units[0].payments.captures[0];

        setMessage(`Transaction ${transaction.status}: ${transaction.id}. See console for all available details`);
        console.log("Capture result", orderData, JSON.stringify(orderData, null, 2));
      }

    } catch (error) {
      console.error(error);
      setMessage(`Sorry, your transaction could not be processed...${error}`);
    }
  }

  if (isLoading) return "is loading!";

  if (!searchParams) {
    return (
      <div className={styles.error}>
        <p>Informations de réservation manquantes.</p>
        <Link to="/">Retour à l'accueil</Link>
      </div>
    );
  }

  if (!listing)
    return "Listing not found!"

  return (
    <div className={styles.paymentPage}>
      {/* LEFT */}
      <aside className={styles.summary}>

        <ImageCarousel images={listing.images} />

        <h3>{listing.title}</h3>
        <p className={styles.location}>📍 {listing.location}</p>

        <div className={styles.summaryRow}>
          <span>Dates</span>
          <span>
            {start} to {end}
          </span>
        </div>

        <div className={styles.summaryRow}>
          <span>{listing.price}€ × {diffDays} nuits</span>
          <span>{totalPrice}€</span>
        </div>

        <div className={styles.total}>
          <span>Total</span>
          <strong>{totalPrice}€</strong>
        </div>
      </aside>

      <div className={styles.paymentForm}>
        <h2>Vos coordonnées</h2>

        {bookingFormData && <BookingForm formData={bookingFormData} onChange={function (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>): void {
          throw new Error("Function not implemented.");
        }} />}
        <h2>Confirmer et payer</h2>

        {/* <form action={handlePayment}>
          <div className={styles.formGroup}>
            <label>Nom sur la carte</label>
            <input name="userName" required placeholder="Jean Dupont" />
          </div>

          <div className={styles.formGroup}>
            <label>Numéro de carte</label>
            <input name="cardNumber" required placeholder="1234 5678 9012 3456" />
          </div>

          <div className={styles.row}>
            <div className={styles.formGroup}>
              <label>Date d’expiration</label>
              <input name="expiryDate" required placeholder="MM / AA" />
            </div>

            <div className={styles.formGroup}>
              <label>CVC</label>
              <input name="cardVerifCode" required placeholder="123" />
            </div>
          </div>

          <button className={styles.payBtn}>
            Payer {totalPrice}€
          </button>
        </form> */}


        <PayPalButtons
          style={{
            shape: "rect",
            layout: "vertical",
            color: "silver",
            label: "paypal",
          }}
          createOrder={handleCreateOrder}
          onApprove={handleApprove}
        />
      </div>

      {/* RIGHT */}

    </div>
  );
}

export default Bookings;
