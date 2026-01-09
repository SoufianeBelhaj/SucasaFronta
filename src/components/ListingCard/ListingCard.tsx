import { Bath, Bed, MapPin, PenLine, Trash2, UsersRound } from "lucide-react";
import styles from "./listingCard.module.css";
import ImageCarousel from "../ImageCarousel/ImageCarousel";
import type { ImageFile } from "../Steps/Images/Images";

type ListingCardProps = {
    images: ImageFile[];
    title: string;
    address: string;
    description?: string;
    price: number;
    guests: number;
    bedrooms: number;
    bathrooms: number;
    onDelete?: (e: React.MouseEvent) => void; // Updated to handle event
    onEdit?: () => void;
    onClick?: () => void;
};

export default function ListingCard({
    images,
    title,
    address,
    description,
    price,
    guests,
    bedrooms,
    bathrooms,
    onDelete,
    onEdit,
    onClick
}: ListingCardProps) {
    return (
        <div className={styles.listingCard} onClick={onClick && onClick}>
            <div className={styles.carouselWrapper}>
                <ImageCarousel images={images} />
                <div className={styles.listingActions}>
                    {onEdit && <button
                        className={`${styles.iconBtn} ${styles.edit}`}
                        onClick={onEdit}
                        aria-label="Edit listing"
                    >
                        <PenLine size={20} strokeWidth={1.5} />
                    </button>}

                    {onDelete && <button
                        className={`${styles.iconBtn} ${styles.delete}`}
                        onClick={onDelete}
                        aria-label="Delete listing"
                    >
                        <Trash2 size={20} strokeWidth={1.5} />
                    </button>}
                </div>
                <span className={styles.listingPrice}>{price} dh / nuit</span>
            </div>

            <div className={styles.listingContent}>
                <h3>{title}</h3>
                <div className={styles.address}>
                    <MapPin size={16} />
                    <span>{address}</span>
                </div>
                {description && <p className={styles.description}>{description}</p>}
            </div>

            <div className={styles.amenities}>
                <div className={styles.amenity}>
                    <UsersRound size={16} color="#0077ff" />
                    <span>{guests}</span>
                </div>
                <div className={styles.amenity}>
                    <Bed size={16} color="#0077ff" />
                    <span>
                        {bedrooms}
                    </span>
                </div>

                <div className={styles.amenity}>
                    <Bath size={16} color="#0077ff" />
                    <span>{bathrooms}</span>
                </div>
            </div>
        </div>
    );
}