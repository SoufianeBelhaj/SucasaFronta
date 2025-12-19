import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { userListingsInfoQuery } from "../../queries/userListingsInfoQuery";
import { Outlet, useMatch, useNavigate, useParams } from "react-router-dom";
import "./listingsManagement.css";
import useAuth from "../../auth/useAuth";
import { Calendar, House } from "lucide-react";

const ListingsManagement = () => {
    const { user } = useAuth();
    const isIndex = useMatch("/host")
    const isListings = useMatch("/host/listings");
    const isCalendar = useMatch("/host/calendar");
    const navigate = useNavigate();

    const activeTab = isListings || isIndex ? "listings" : isCalendar ? "calendar" : null;

    // const [activeTab, setActiveTab] = useState<'listings' | 'calendar'>(tab);

    // Fetch listings for the current user
    const { data: listings, isLoading: isListingsLoading } = useQuery({
        ...userListingsInfoQuery(user?.id),
        enabled: !!user
    });

    const handleTabChange = (tab: 'listings' | 'calendar') => {
        // setActiveTab(tab);
        navigate(tab)
    };

    if (isListingsLoading) return <p>Chargement...</p>;

    return (
        <div className="my-listings-container">
            {/* Tab Navigation */}
            <div className="tabs">
                <button
                    className={activeTab === 'listings' ? 'active' : ''}
                    onClick={() => handleTabChange('listings')}
                >
                    {/* Mes Annonces */}
                    <House />
                </button>
                <button
                    className={activeTab === 'calendar' ? 'active' : ''}
                    onClick={() => handleTabChange('calendar')}
                >
                    <Calendar />
                </button>
            </div>
            {/* <div className={`${activeTab}-tab`}> */}
            <Outlet context={{ listings }} />
            {/* </div> */}
        </div>
    );
};

export default ListingsManagement;
