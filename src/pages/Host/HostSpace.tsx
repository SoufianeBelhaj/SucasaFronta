import { Outlet, useMatch, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Calendar, House } from "lucide-react";

import { userListingsInfoQuery } from "../../queries/userListingsInfoQuery";
import type { User } from "../../types/user";
import useAuth from "../../auth/useAuth";

import styles from "./hostSpace.module.css";

const HostSpace = () => {
    const { user } = useAuth() as { user: User };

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

    const { data: listings, isLoading } = useQuery({
        ...userListingsInfoQuery(user?.id),
        enabled: !!user,
    });

    const handleTabChange = (tab: string) => {
        navigate(tab);
    };

    if (isLoading) return <p>Chargement...</p>;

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