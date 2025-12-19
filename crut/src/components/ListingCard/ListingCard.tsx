import { Trash, Edit, Calendar, Cross, X } from "lucide-react";
import "./listingCard.css";

type ListingCardProps = {
    image: string;
    title: string;
    address: string;
    price: number;
    onDelete: () => void;
    onEdit: () => void;
    onClick: () => void;
};

export default function ListingCard({
    image,
    title,
    address,
    price,
    onDelete,
    onEdit,
    onClick
}: ListingCardProps) {
    return (
        <div className="listing-card" onClick={onClick}>
            <img src={image} alt={title} className="listing-image" />

            <div className="listing-content">
                <h3>{title}</h3>
                <p>{address}</p>
                <p className="listing-price">{price} € / nuit</p>
            </div>


            <div className="listing-actions">
                <button
                    className="icon-btn delete"
                    onClick={onDelete}
                    aria-label="Delete listing"
                >
                    <X size={20} strokeWidth={1.5} />
                </button>
            </div>
        </div>
    );
}
