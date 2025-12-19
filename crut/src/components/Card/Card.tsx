import { Link } from "react-router-dom";
import "./card.css";

function Card({ id, images, title, location, startDate, endDate, status }) {
  return (
    <Link to={`/booking/confirmation/${id}`}>
      <div className="card">
        <img src={images} alt={title} />
        <h4>{title}</h4>
        <p>{location}</p>
        <div className="dates">
          <p>{new Date(startDate).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'short',     // full month name
            day: 'numeric',
          })}</p>
          <p>-</p>
          <p>{new Date(endDate).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'short',     // full month name
            day: 'numeric',
          })}</p>
        </div>
        <p>{status}</p>
      </div >
    </Link>
  );
}

export default Card;
