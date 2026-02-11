import { Link, useNavigate, useOutletContext } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import ListingCard from "../../components/ListingCard";
import type { Logement } from "../../types/Logement.ts";
import styles from "./styles/myListings.module.css";
import { deleteLogementMutation } from "../../queries/deleteLogementMutation";
import useAuth from "../../auth/useAuth";

const MyListings = () => {
    const { listings } = useOutletContext() as { listings: Logement[] };
    const navigate = useNavigate();
    const auth = useAuth();

    // Get dynamic user ID from auth context
    const userId = auth?.user?.idUtilisateur;

    const deleteMutation = useMutation({
        ...deleteLogementMutation(),
        onSuccess: () => {
            window.location.reload();
        },
    });

    function handleDelete(id: number | undefined): void {
        if (id)
            deleteMutation.mutate(id);
    }

    function handleEdit(id: number | undefined): void {
        if (id)
            navigate(`/host/edit-listing/${id}`);
    }

    // Show loading state while fetching user
    if (auth?.isPending) {
        return <div>Chargement...</div>;
    }

    // Show error if user fetch failed
    if (auth?.error) {
        return <div>Erreur de chargement de l'utilisateur</div>;
    }

    // Redirect or show message if no user is logged in
    if (!userId) {
        return <div>Veuillez vous connecter pour voir vos annonces</div>;
    }

    if (!listings || listings.length === 0) {
        return (
            <div>
                <div className={styles.header}>
                    <Link
                        to="/host/add-listing"
                        className={styles.addListingLink}
                    >
                        Ajouter une annonce
                    </Link>
                </div>
                <div className={styles.emptyState}>
                    Aucune annonce disponible.
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className={styles.header}>
                <Link
                    to="/host/add-listing"
                    className={styles.addListingLink}
                >
                    Ajouter une annonce
                </Link>
            </div>
            <div className={styles.grid}>
                {listings.map((listing: Logement) => {
                    // Use images array from backend, fallback to single image
                    const images = listing.images || (listing.image ? [listing.image] : []);

                    return (
                        <ListingCard
                            key={listing.idLogement}
                            images={images}
                            title={listing.title ?? ""}
                            address={`${listing.number ?? ''} ${listing.road ?? ''}, ${listing.city ?? ''}, ${listing.country ?? ''}`.trim()}
                            price={listing.price ?? 0}
                            onDelete={(e) => {
                                e.stopPropagation();
                                handleDelete(listing.idLogement);
                            }}
                            onEdit={() => handleEdit(listing.idLogement)}
                            guests={listing.guests ?? 0}
                            bedrooms={listing.bedrooms ?? 0}
                            bathrooms={listing.bathrooms ?? 0}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default MyListings;