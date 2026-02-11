import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LogementInfoQuery } from "../queries/LogementInfoQuery";
import useAuth from "../auth/useAuth";
import BookingForm from "../components/BookingForm";
import type { ReservationFormData } from "../types/ReservationFormData";
import type { ReservationCreateRequest } from "../types/ReservationCreateRequest";
import ImageCarousel from "../components/ImageCarousel";
import styles from "./styles/bookings.module.css";
import { useState } from "react";
import { PayPalButtons } from "@paypal/react-paypal-js";

function Bookings() {
  const auth = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [message, setMessage] = useState<string>("");
  const [paymentError, setPaymentError] = useState<string>("");

  const { user } = auth ? auth : { user: null };

  const [formData, setFormData] = useState<ReservationFormData | undefined>(
      user ? {
        firstname: user.prenomUtilisateur,
        lastname: user.nomUtilisateur,
        email: user.email,
        phone: user.numTelephone,
        country: user.country
      } : undefined
  );

  const listingId = searchParams ? searchParams.get("listingId") : undefined;
  const start = searchParams ? searchParams.get("start") : undefined;
  const end = searchParams ? searchParams.get("end") : undefined;

  const { data: listing, isLoading, isError } = useQuery({
    ...LogementInfoQuery(listingId || ""),
    enabled: !!listingId
  });

  // Validation
  if (!listingId || !start || !end) {
    return (
        <div className={styles.error}>
          <h2>Informations de réservation manquantes</h2>
          <p>Veuillez sélectionner un logement et des dates depuis la page d'accueil.</p>
          <Link to="/" className={styles.backLink}>Retour à l'accueil</Link>
        </div>
    );
  }

  // Date validation
  const startDate = new Date(start);
  const endDate = new Date(end);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (startDate < today) {
    return (
        <div className={styles.error}>
          <h2>Date invalide</h2>
          <p>La date de début doit être dans le futur.</p>
          <Link to={`/listing/${listingId}`} className={styles.backLink}>
            Retour au logement
          </Link>
        </div>
    );
  }

  if (endDate <= startDate) {
    return (
        <div className={styles.error}>
          <h2>Dates invalides</h2>
          <p>La date de fin doit être après la date de début.</p>
          <Link to={`/listing/${listingId}`} className={styles.backLink}>
            Retour au logement
          </Link>
        </div>
    );
  }

  const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return (
        <div className={styles.error}>
          <h2>Durée invalide</h2>
          <p>La réservation doit être d'au moins une nuit.</p>
          <Link to={`/listing/${listingId}`} className={styles.backLink}>
            Retour au logement
          </Link>
        </div>
    );
  }

  const totalPrice = listing ? (listing.price ?? 0) * diffDays : 0;

  // Create reservation mutation
  const createReservationMutation = useMutation({
    mutationFn: async (reservationData: ReservationCreateRequest) => {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reservationData)
      });
      if (!response.ok) {
        throw new Error("Erreur lors de la création de la réservation");
      }
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      navigate(`/booking-confirmation/${data.idReservation}`);
    },
    onError: (error) => {
      setPaymentError("Erreur lors de la création de la réservation. Veuillez réessayer.");
      console.error(error);
    }
  });

  const handleCreateOrder = (data: any, actions: any) => {
    // Validate form before payment
    if (!formData?.firstname || !formData?.lastname || !formData?.email) {
      setPaymentError("Veuillez remplir tous les champs obligatoires");
      return Promise.reject(new Error("Form validation failed"));
    }

    setPaymentError("");
    return actions.order.create({
      purchase_units: [{
        amount: {
          currency_code: "EUR",
          value: totalPrice.toFixed(2)
        },
        description: `Réservation ${listing?.title || ''} - ${diffDays} nuit${diffDays > 1 ? 's' : ''}`
      }]
    });
  };

  const handleApprove = async (data: any, actions: any) => {
    try {
      // Capture the payment
      const details = await actions.order.capture();

      console.log("Payment captured:", details);
      setMessage(`Paiement réussi! Transaction ID: ${details.id}`);

      // Create reservation after successful payment
      if (user && listing) {
        const reservationData: ReservationCreateRequest = {
          dateDebResv: start,
          dateFinResv: end,
          utilisateur: {
            idUtilisateur: user.idUtilisateur
          },
          logement: {
            idLogement: listing.idLogement!
          }
        };

        createReservationMutation.mutate(reservationData);
      } else {
        setPaymentError("Vous devez être connecté pour effectuer une réservation");
      }

    } catch (error) {
      console.error("Payment error:", error);
      setPaymentError(`Erreur lors du paiement: ${error}`);
    }
  };

  const handleError = (err: any) => {
    console.error("PayPal error:", err);
    setPaymentError("Une erreur est survenue avec PayPal. Veuillez réessayer.");
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (formData) {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    }
  };

  if (isLoading) {
    return <div className={styles.loading}>Chargement des informations...</div>;
  }

  if (isError || !listing) {
    return (
        <div className={styles.error}>
          <h2>Logement introuvable</h2>
          <p>Le logement demandé n'existe pas ou n'est plus disponible.</p>
          <Link to="/" className={styles.backLink}>Retour à l'accueil</Link>
        </div>
    );
  }

  if (!user) {
    return (
        <div className={styles.error}>
          <h2>Connexion requise</h2>
          <p>Vous devez être connecté pour effectuer une réservation.</p>
          <Link to={`/login?redirect=/bookings?listingId=${listingId}&start=${start}&end=${end}`} className={styles.backLink}>
            Se connecter
          </Link>
        </div>
    );
  }

  // Build location string from listing data
  const location = [
    listing.number,
    listing.road,
    listing.city,
    listing.postcode,
    listing.country
  ].filter(Boolean).join(', ');

  // Format dates for display
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
      <div className={styles.paymentPage}>
        {/* LEFT SIDEBAR - SUMMARY */}
        <aside className={styles.summary}>
          <ImageCarousel images={listing.image ? [listing.image] : []} />
          <h3>{listing.title}</h3>
          <p className={styles.location}>📍 {location}</p>

          <div className={styles.summaryDetails}>
            <div className={styles.summaryRow}>
              <span>Check-in</span>
              <span>{formatDate(start)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Check-out</span>
              <span>{formatDate(end)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Durée</span>
              <span>{diffDays} nuit{diffDays > 1 ? 's' : ''}</span>
            </div>
          </div>

          <hr />

          <div className={styles.priceBreakdown}>
            <div className={styles.summaryRow}>
              <span>{listing.price}€ × {diffDays} nuit{diffDays > 1 ? 's' : ''}</span>
              <span>{totalPrice}€</span>
            </div>
          </div>

          <hr />

          <div className={styles.total}>
            <span>Total (EUR)</span>
            <strong>{totalPrice.toFixed(2)}€</strong>
          </div>
        </aside>

        {/* RIGHT SIDE - FORM & PAYMENT */}
        <div className={styles.paymentForm}>
          <h2>Vos coordonnées</h2>
          {formData && (
              <BookingForm
                  formData={formData}
                  onChange={handleFormChange}
              />
          )}

          <h2>Confirmer et payer</h2>
          <p className={styles.paymentInfo}>
            Votre réservation ne sera confirmée qu'après validation du paiement.
          </p>

          {paymentError && (
              <div className={styles.errorMessage}>
                ⚠️ {paymentError}
              </div>
          )}

          {message && (
              <div className={styles.successMessage}>
                ✅ {message}
              </div>
          )}

          {createReservationMutation.isPending && (
              <div className={styles.loadingMessage}>
                Création de votre réservation en cours...
              </div>
          )}

          <div className={styles.paypalContainer}>
            <PayPalButtons
                style={{
                  shape: "rect",
                  layout: "vertical",
                  color: "gold",
                  label: "pay",
                }}
                createOrder={handleCreateOrder}
                onApprove={handleApprove}
                onError={handleError}
                disabled={!formData?.firstname || !formData?.lastname || !formData?.email}
            />
          </div>

          <p className={styles.disclaimer}>
            En cliquant sur "Payer", vous acceptez les conditions générales et la politique d'annulation.
          </p>
        </div>
      </div>
  );
}

export default Bookings;