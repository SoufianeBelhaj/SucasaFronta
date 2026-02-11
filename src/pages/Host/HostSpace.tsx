import { Outlet, useMatch, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Calendar, House } from "lucide-react";
import { UtilisateurLogementInfoQuery } from "../../queries/UtilisateurLogementInfoQuery";
import type { Utilisateur } from "../../types/Utilisateur";
import useAuth from "../../auth/useAuth";
import styles from "./styles/hostSpace.module.css";

const HostSpace = () => {
    const { user } = useAuth() as { user: Utilisateur };
    const isIndex = useMatch("/host");
    const isListings = useMatch("/host/listings");
    const isCalendar = useMatch("/host/calendar");
    const navigate = useNavigate();

    const activeTab =
        isListings || isIndex
            ? "listings"
            : isCalendar
                ? "calendar"
                : null;

    const { data: listings, isLoading, error } = useQuery({
        ...UtilisateurLogementInfoQuery(user?.idUtilisateur ?? 0),
        enabled: !!user,
    });

    console.log("HostSpace - User:", user);
    console.log("HostSpace - Listings:", listings);
    console.log("HostSpace - IsLoading:", isLoading);
    console.log("HostSpace - Error:", error);

    const handleTabChange = (tab: string) => {
        navigate(tab);
    };

    if (isLoading) return <p>Chargement...</p>;

    if (error) return <p>Erreur: {error.message}</p>;

    return (
        <div className={styles.hostSpaceContainer}>
            {/* Sidebar tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === "listings" ? styles.tabActive : ""}`}
                    onClick={() => handleTabChange("listings")}
                >
                    <House />
                    Mes Annonces
                </button>
                <button
                    className={`${styles.tab} ${activeTab === "calendar" ? styles.tabActive : ""}`}
                    onClick={() => handleTabChange("calendar")}
                >
                    <Calendar />
                    Calendrier
                </button>
            </div>
            <div className={styles.outletWrapper}>
                <Outlet context={{ listings }} />
            </div>
        </div>
    );
};

export default HostSpace;