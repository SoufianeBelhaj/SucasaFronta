import { Link, useNavigate, useOutletContext } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";

import ListingCard from "../../../components/ListingCard/ListingCard";
import type { Listing } from "../../../types/listing";

import styles from "./myListings.module.css";
import { deleteListingMutation } from "../../../queries/deleteListingMutation";

const MyListings = () => {
    const { listings } = useOutletContext() as { listings: Listing[] };
    const navigate = useNavigate();

    const deleteMutation = useMutation({
        ...deleteListingMutation(),
        onSuccess: () => {
            navigate("/host/listings");
        },
    });

    function handleDelete(id: number | undefined): void {
        if (id)
            deleteMutation.mutate(id);
    }

    function handleEdit(id: number | undefined): void {
        if (id)
            navigate(`/host/edit-listing/${id}`)
    }

    if (!listings)
        return "Aucune annonce disponible.";

    return (
        <div>
            <div className={styles.header} >
                <Link
                    to="/host/add-listing"
                    className={styles.addListingLink}
                >
                    Ajouter une annonce
                </Link>
            </div>
            <div className={styles.grid}>
                {listings.map((listing: Listing) => (
                    <ListingCard
                        key={listing.id}
                        images={listing.images ?? []}
                        title={listing.title ?? ""}
                        address={`${listing.number} ${listing.road}, ${listing.city}, ${listing.country}`}
                        price={listing.price ?? 0}
                        onDelete={() => handleDelete(listing.id)}
                        onEdit={() => handleEdit(listing.id)}
                        guests={listing.guests ?? 0}
                        bedrooms={listing.bedrooms ?? 0}
                        bathrooms={listing.bathrooms ?? 0}
                    />
                ))}
            </div>
        </div>
    );
};

export default MyListings;
