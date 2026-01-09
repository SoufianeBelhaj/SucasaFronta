import { useParams, Link } from "react-router-dom";
import listings from "../../data/listings";
import styles from "./listing.module.css";
import { useMemo, useState } from "react";
import DatePicker from "../../components/DatePicker/DatePicker";

const AMENITIES = [
  { label: "Wi-Fi rapide", icon: "📶" },
  { label: "Cuisine équipée", icon: "🍳" },
  { label: "Espace de travail", icon: "💻" },
  { label: "Parking gratuit", icon: "🚗" },
  { label: "Lave-linge", icon: "🧺" },
];

function Listing() {
  const { id } = useParams();
  const listing = listings.find((l) => l.id === parseInt(id));

  const [showMap, setShowMap] = useState(false);
  const [dates, setDates] = useState({ start: null, end: null });

  if (!listing) return <div className={styles['error-state']}>Annonce introuvable.</div>;


  const nights = useMemo(() => {
    if (!dates.start || !dates.end) return 0;
    const start = new Date(dates.start);
    const end = new Date(dates.end);
    return Math.max(
      Math.ceil((end - start) / (1000 * 60 * 60 * 24)),
      0
    );
  }, [dates]);

  const totalPrice = nights * listing.price;

  return (
    <div className={styles['listing-page-wrapper']}>
      {/* LEFT SIDE: Hero Image */}
      <div className={styles['listing-hero']}>
        <img src={listing.image} alt={listing.title} className={styles['listing-image']} />
      </div>

      {/* RIGHT SIDE: Information & Sidebar */}
      <div className={styles['listing-content-column']}>
        <div className={styles['listing-info']}>
          <h2 className={styles['listing-title']}>{listing.title}</h2>

          <div className={styles['price-tag']}>
            <span className={styles['price-amount']}>{listing.price}€</span> / nuit
          </div>
          {/* <hr className={styles.divider} /> */}
        </div>

        <p
          className={styles["listing-location"]}
          onClick={() => setShowMap((v) => !v)}
        >
          📍 {listing.location} ·{" "}
          <span className={styles["show-map"]}>
            {showMap ? "Masquer la carte" : "Afficher la carte"}
          </span>
        </p>

        {showMap && (
          <div className={styles["map-placeholder"]}>
            <div className={styles["map-mock"]}>
              Carte de {listing.location}
            </div>
          </div>
        )}

        <div className={styles['listing-description']}>
          <h3>À propos de ce logement</h3>
          <p>{listing.description}</p>
        </div>

        <div className={styles['amenities-section']}>
          <h3>Ce que propose ce logement</h3>
          <div className={styles['amenities-grid']}>
            {AMENITIES.map((item, index) => (
              <div key={index} className={styles['amenity-item']}>
                <span className={styles['amenity-icon']}>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar inside the right column */}
        <aside className={styles['listing-sidebar']}>
          <h3>Reservez vos dates</h3>
          <DatePicker
            value={dates}
            onChange={setDates}
          />

          {/* PRICE SUMMARY */}
          {nights > 0 && (
            <div className={styles["price-summary"]}>
              <div>
                {listing.price}€ × {nights} nuits
              </div>
              <strong>Total : {totalPrice}€</strong>
            </div>
          )}
          <Link to={`/bookings?listingId=${id}&start=${dates.start}&end=${dates.end}`} className={styles['listing-btn']}>
            Réserver maintenant
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default Listing;