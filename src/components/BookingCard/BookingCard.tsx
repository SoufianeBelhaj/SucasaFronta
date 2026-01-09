import { Link } from "react-router-dom";
import styles from "./bookingCard.module.css";

interface PropsType {
  id: number;
  images: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  status: string;
}

function BookingCard({ id, images, title, location, startDate, endDate, status }: PropsType) {
  return (
    <Link to={`/booking/details/${id}`} className={styles.linkWrapper}>
      <div className={styles.card}>
        <img src={images} alt={title} className={styles.cardImg} />
        <h4 className={styles.title}>{title}</h4>
        <p className={styles.location}>{location}</p>
        <div className={styles.dates}>
          <p>{new Date(startDate).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}</p>
          <p>-</p>
          <p>{new Date(endDate).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}</p>
        </div>
        <p className={styles.status}>{status}</p>
      </div >
    </Link>
  );
}

export default BookingCard;