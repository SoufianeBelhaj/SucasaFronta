import { useNavigate, useOutletContext } from "react-router-dom";
import ListingCard from "../../../components/ListingCard/ListingCard";
import type { Listing } from "../../../types/listing";
import "./myListings.css";

const MyListings = () => {
    const { listings } = useOutletContext();
    const navigate = useNavigate();

    return (
        <div className="grid">
            {listings?.length === 0
                ? "Aucune annonce disponible."
                : listings?.map((listing: Listing) => (
                    <ListingCard
                        key={listing.id}
                        image={listing.image}
                        title={listing.title}
                        address={listing.location}
                        price={listing.price}
                        onDelete={() => handleDelete(listing.id)}
                        onEdit={() => handleEdit(listing.id)}
                        onClick ={() => navigate("/host/edit")}
                    />
                ))}
        </div>
    );
};

export default MyListings;
