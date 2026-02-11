import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import DatePicker from "../components/DatePicker";
import { LogementInfoQuery } from "../queries/LogementInfoQuery";
import { checkAvailabilityQuery } from "../queries/checkAvailabilityQuery";
import type { DateRange } from "../components/DatePicker";
import type { Amenity } from "../types/Amenity";
import styles from "./styles/listing.module.css";

const DEFAULT_AMENITIES = [
  { label: "Wi-Fi rapide", icon: "📶" },
  { label: "Cuisine équipée", icon: "🍳" },
  { label: "Espace de travail", icon: "💻" },
  { label: "Parking gratuit", icon: "🚗" },
  { label: "Lave-linge", icon: "🧺" },
];

function Listing() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [showMap, setShowMap] = useState(false);
  const [dates, setDates] = useState<DateRange>({ start: undefined, end: undefined });

  // Fetch listing details using React Query
  const { data: listing, isLoading: loading, error: queryError } = useQuery({
    ...LogementInfoQuery(id || ""),
    enabled: !!id
  });

  // Check availability when dates are selected
  const { data: isAvailable, isLoading: isCheckingAvailability } = useQuery({
    ...checkAvailabilityQuery(
        parseInt(id || "0"),
        dates.start || "",
        dates.end || ""
    ),
    enabled: !!id && !!dates.start && !!dates.end
  });

  const nights = useMemo(() => {
    if (!dates.start || !dates.end) return 0;
    const start = new Date(dates.start);
    const end = new Date(dates.end);
    return Math.max(
        Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)),
        0
    );
  }, [dates]);

  const totalPrice = listing ? nights * (listing.price ?? 0) : 0;

  const availabilityError = dates.start && dates.end && isAvailable === false
      ? "Ces dates ne sont pas disponibles. Veuillez choisir d'autres dates."
      : null;

  const handleReservation = () => {
    if (!dates.start || !dates.end) {
      alert("Veuillez sélectionner des dates");
      return;
    }
    if (availabilityError) {
      alert(availabilityError);
      return;
    }
    // Navigate to bookings page with query parameters
    navigate(`/bookings?listingId=${id}&start=${dates.start}&end=${dates.end}`);
  };

  // Loading state
  if (loading) {
    return (
        <div className={styles['error-state']}>
          <div>Chargement...</div>
        </div>
    );
  }

  // Error state
  const error = queryError ? (queryError as Error).message : null;
  if (error || !listing) {
    return (
        <div className={styles['error-state']}>
          <h2>Erreur</h2>
          <p>{error || "Annonce introuvable"}</p>
          <Link to="/">Retour à l'accueil</Link>
        </div>
    );
  }

  // Build location string from listing data
  const locationParts = [
    listing.number ? `${listing.number}` : '',
    listing.road || '',
    listing.city || listing.town || listing.village || '',
    listing.postcode || '',
    listing.country || ''
  ].filter(Boolean);
  const location = locationParts.join(', ');

  // Build description
  const description = listing.description || `Magnifique ${listing.typeLogement?.toLowerCase() || 'logement'} disponible à la réservation.`;

  return (
      <div className={styles['listing-page-wrapper']}>
        {/* LEFT SIDE: Hero Image */}
        <div className={styles['listing-hero']}>
          <img
              src={listing.image || `https://source.unsplash.com/800x600/?apartment`}
              alt={listing.title || "Logement"}
              className={styles['listing-image']}
          />
        </div>

        {/* RIGHT SIDE: Information & Sidebar */}
        <div className={styles['listing-content-column']}>
          <div className={styles['listing-info']}>
            <h2 className={styles['listing-title']}>{listing.title}</h2>
            <div className={styles['price-tag']}>
              <span className={styles['price-amount']}>{listing.price}€</span> / nuit
            </div>
            <div className={styles['property-details']}>
              <span>👥 {listing.guests || 0} personnes</span>
              <span style={{ marginLeft: '1rem' }}>🛏️ {listing.bedrooms || 0} chambres</span>
              <span style={{ marginLeft: '1rem' }}>🚿 {listing.bathrooms || 0} salles de bain</span>
            </div>
          </div>

          <p
              className={styles["listing-location"]}
              onClick={() => setShowMap((v) => !v)}
          >
            📍 {location} ·{" "}
            <span className={styles["show-map"]}>
            {showMap ? "Masquer la carte" : "Afficher la carte"}
          </span>
          </p>

          {showMap && (
              <div className={styles["map-placeholder"]}>
                <div className={styles["map-mock"]}>
                  Carte de {location}
                </div>
              </div>
          )}

          <div className={styles['listing-description']}>
            <h3>À propos de ce logement</h3>
            <p>{description}</p>

            {listing.bailleur && (
                <div className={styles['bailleur-info']}>
                  <h4>Propriétaire</h4>
                  <p>
                    <strong>{listing.bailleur.prenomUtilisateur} {listing.bailleur.nomUtilisateur}</strong>
                    <br />
                    📧 {listing.bailleur.email}
                    <br />
                    📞 {listing.bailleur.numTelephone}
                    <br />
                    🌍 {listing.bailleur.country}
                  </p>
                </div>
            )}
          </div>

          <div className={styles['amenities-section']}>
            <h3>Ce que propose ce logement</h3>
            <div className={styles['amenities-grid']}>
              {listing.amenities && listing.amenities.length > 0 ? (
                  listing.amenities.map((amenity: Amenity) => (
                      <div key={amenity.idAmenity} className={styles['amenity-item']}>
                        <span className={styles['amenity-icon']}>{amenity.icon || '✓'}</span>
                        <span>{amenity.displayName}</span>
                      </div>
                  ))
              ) : (
                  DEFAULT_AMENITIES.map((item, index) => (
                      <div key={index} className={styles['amenity-item']}>
                        <span className={styles['amenity-icon']}>{item.icon}</span>
                        <span>{item.label}</span>
                      </div>
                  ))
              )}
            </div>
          </div>

          {/* Sidebar inside the right column */}
          <aside className={styles['listing-sidebar']}>
            <h3>Réservez vos dates</h3>
            <DatePicker
                value={dates}
                onChange={setDates}
            />

            {/* Availability check feedback */}
            {isCheckingAvailability && (
                <div className={styles['availability-check']}>
                  Vérification de la disponibilité...
                </div>
            )}

            {availabilityError && (
                <div className={styles['availability-error']}>
                  ⚠️ {availabilityError}
                </div>
            )}

            {/* PRICE SUMMARY */}
            {nights > 0 && !availabilityError && (
                <div className={styles["price-summary"]}>
                  <div>
                    {listing.price}€ × {nights} {nights > 1 ? 'nuits' : 'nuit'}
                  </div>
                  <strong>Total : {totalPrice}€</strong>
                </div>
            )}

            <button
                onClick={handleReservation}
                className={styles['listing-btn']}
                disabled={!dates.start || !dates.end || isCheckingAvailability || !!availabilityError}
            >
              {isCheckingAvailability ? 'Vérification...' : 'Réserver maintenant'}
            </button>
          </aside>
        </div>
      </div>
  );
}

export default Listing;