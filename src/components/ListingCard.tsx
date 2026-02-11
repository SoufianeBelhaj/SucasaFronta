import { Bath, Bed, MapPin, UsersRound, PenLine, Trash2 } from "lucide-react";
import styles from "./styles/listingCard.module.css";
import ImageCarousel from "./ImageCarousel";

interface ListingCardProps {
    images: string[]; // Array of image URLs
    title: string;
    address: string;
    description?: string;
    price: number;
    guests: number;
    bedrooms: number;
    bathrooms: number;
    onClick?: () => void;
    onEdit?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    onDelete?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export default function ListingCard({
    images,
    title,
    address,
    description,
    price,
    guests,
    bedrooms,
    bathrooms,
    onClick,
    onEdit,
    onDelete
}: ListingCardProps) {
    return (
        <div className={styles.listingCard} onClick={onClick}>
            {/* IMAGE CAROUSEL */}
            <div className={styles.carouselWrapper}>
                <ImageCarousel images={images} />
                
                {/* EDIT / DELETE BUTTONS */}
                <div className={styles.listingActions}>
                    {onEdit && (
                        <button
                            className={`${styles.iconBtn} ${styles.edit}`}
                            onClick={(e) => { e.stopPropagation(); onEdit(e); }}
                            aria-label="Edit listing"
                        >
                            <PenLine size={20} strokeWidth={1.5} />
                        </button>
                    )}

                    {onDelete && (
                        <button
                            className={`${styles.iconBtn} ${styles.delete}`}
                            onClick={(e) => { e.stopPropagation(); onDelete(e); }}
                            aria-label="Delete listing"
                        >
                            <Trash2 size={20} strokeWidth={1.5} />
                        </button>
                    )}
                </div>

                {/* PRICE TAG */}
                <span className={styles.listingPrice}>{price} dh / nuit</span>
            </div>

            {/* LISTING INFO */}
            <div className={styles.listingContent}>
                <h3>{title}</h3>
                <div className={styles.address}>
                    <MapPin size={16} />
                    <span>{address}</span>
                </div>
                {description && <p className={styles.description}>{description}</p>}
            </div>

            {/* AMENITIES */}
            <div className={styles.amenities}>
                <div className={styles.amenity}>
                    <UsersRound size={16} color="#0077ff" />
                    <span>{guests}</span>
                </div>
                <div className={styles.amenity}>
                    <Bed size={16} color="#0077ff" />
                    <span>{bedrooms}</span>
                </div>
                <div className={styles.amenity}>
                    <Bath size={16} color="#0077ff" />
                    <span>{bathrooms}</span>
                </div>
            </div>
        </div>
    );
}
