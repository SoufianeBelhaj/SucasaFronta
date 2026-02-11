import { useCallback, useState } from "react";
import { useNavigate, useSearchParams, useSubmit } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { debounce } from "lodash";
import PriceRangeSelector, { type PriceRange } from "../components/PriceRangeSelector";
import DatePicker, { type DateRange } from "../components/DatePicker";
import CardSkeleton from "../components/CardSkeleton";
import SearchBar from "../components/SearchBar";
import RoomsSelector, { type Room } from "../components/RoomsSelector";
import { LogementQuery } from "../queries/LogementQuery";
import { amenitiesQuery } from "../queries/amenitiesQuery";
import { LogementPricesQuery } from "../queries/LogementPricesQuery";
import styles from "./styles/home.module.css";
import ListingCard from "../components/ListingCard";

function Home() {
    const [urlSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const submit = useSubmit();

    const params = Object.fromEntries([...urlSearchParams.entries()]);
    const initialQuery = params.query ?? "";
    const initialStartDate = params.start;
    const initialEndDate = params.end;
    const initialMinPrice = params.minPrice ? parseInt(params.minPrice) : undefined;
    const initialMaxPrice = params.maxPrice ? parseInt(params.maxPrice) : undefined;
    const initialAmenities = params.amenities?.split(",").map(a => parseInt(a)) ?? [];
    const initialRooms = params.roomsGuests?.split(",").map(g => ({ guests: parseInt(g) })) ?? [{ guests: 2 }];

    const [query, setQuery] = useState<string>(initialQuery);
    const [dateRange, setDateRange] = useState<DateRange>({ start: initialStartDate, end: initialEndDate });
    const [rooms, setRooms] = useState<Room[]>(initialRooms);

    // Queries
    const { data: listings, isLoading } = useQuery(
        LogementQuery(
            initialQuery || null,
            initialStartDate || null,
            initialEndDate || null,
            initialMinPrice,
            initialMaxPrice,
            initialAmenities.length > 0 ? initialAmenities : undefined
        )
    );
    const { data: prices } = useQuery(LogementPricesQuery());
    const { data: amenities, isLoading: isAmenitiesLoading } = useQuery(amenitiesQuery());

    // Build payload for filtering/search
    const buildPayload = useCallback((amenitiesOverride?: number[], minPrice?: number, maxPrice?: number) => {
        const payload: Record<string, string> = {};
        if (query) payload.query = query;
        if (dateRange?.start) payload.start = dateRange.start;
        if (dateRange?.end) payload.end = dateRange.end;
        if (minPrice != null) payload.minPrice = minPrice.toString();
        if (maxPrice != null) payload.maxPrice = maxPrice.toString();

        const amenitiesToUse = amenitiesOverride ?? initialAmenities;
        if (amenitiesToUse.length) payload.amenities = amenitiesToUse.join(",");

        // IMPORTANT: Include rooms data in the payload
        payload.roomsGuests = rooms.map(r => r.guests ?? 1).join(",");

        return payload;
    }, [query, dateRange, rooms, initialAmenities]);

    const handleSearch = useCallback(() => {
        submit(buildPayload(), { method: "get" });
    }, [submit, buildPayload]);

    const toggleAmenity = (id: number) => {
        const newAmenities = initialAmenities.includes(id)
            ? initialAmenities.filter(a => a !== id)
            : [...initialAmenities, id];
        submit(buildPayload(newAmenities), { method: "get" });
    };

    // PRICE RANGE HANDLER
    const handlePriceChange = (range: PriceRange) => {
        submit(buildPayload(undefined, range.min, range.max), { method: "get" });
    };

    const debouncedHandlePriceChange = debounce(handlePriceChange, 500);

    const handleCardClick = (id: number) => {
        navigate(`/listing/${id}`);
    };

    // ROOMS SELECTOR HANDLERS
    const updateGuests = (index: number, delta: number) => {
        setRooms(prev =>
            prev.map((r, i) => (i === index ? { ...r, guests: Math.max(1, r.guests + delta) } : r))
        );
    };

    const addRoom = () => setRooms(prev => [...prev, { guests: 1 }]);

    const removeRoom = (index: number) => setRooms(prev => prev.filter((_, i) => i !== index));

    if (isAmenitiesLoading) return <div>Loading amenities...</div>;
    if (!amenities || amenities.length === 0) return <div>No amenities available</div>;

    return (
        <div className={styles["home-container"]}>
            {/* SEARCH BAR */}
            <div className={styles["search-bar-container"]}>
                <SearchBar query={query} onQueryChange={setQuery} />
                <DatePicker value={dateRange} onChange={setDateRange} collapsible />

                {/* ROOMS SELECTOR - Correct Usage */}
                <RoomsSelector
                    rooms={rooms}                  // Current rooms state
                    addRoom={addRoom}              // Add room function
                    removeRoom={removeRoom}        // Remove room function
                    updateGuests={updateGuests}    // Update guests function
                />

                <button
                    className={`${styles["search-button"]} ${isLoading ? styles.disabled : ""}`}
                    onClick={handleSearch}
                >
                    Rechercher
                </button>
            </div>

            {/* CONTENT */}
            <div className={styles["content-layout"]}>
                {/* LEFT FILTERS */}
                <aside className={styles["filters"]}>
                    <h3>Filtres</h3>

                    {/* PRICE RANGE SELECTOR - Correct Usage */}
                    <div className={styles["filter-group"]}>
                        <label>Prix par nuit (€)</label>
                        <PriceRangeSelector
                            prices={prices || []}                      // Array of all prices
                            selectedMin={initialMinPrice ?? 0}         // Current min from URL
                            selectedMax={initialMaxPrice ?? 0}         // Current max from URL
                            onRangeChange={debouncedHandlePriceChange} // Debounced handler
                        />
                    </div>

                    <div className={styles["filter-group"]}>
                        <label>Équipements</label>
                        <div className={styles["amenities-filter"]}>
                            {amenities
                                .filter(a => a?.idAmenity != null)
                                .map(a => (
                                    <label key={a.idAmenity} className={styles["amenity-option"]}>
                                        <input
                                            type="checkbox"
                                            checked={initialAmenities.includes(a.idAmenity)}
                                            onChange={() => toggleAmenity(a.idAmenity)}
                                        />
                                        <span>{a.displayName ?? "Unknown"}</span>
                                    </label>
                                ))}
                        </div>
                    </div>

                    <button className={styles["apply-filters"]} onClick={handleSearch}>
                        Appliquer
                    </button>
                </aside>

                {/* LISTINGS */}
                <div className={styles.grid}>
                    {!isLoading
                        ? listings?.map(listing => (
                            <ListingCard
                                key={listing.idLogement}
                                images={listing.image ? [listing.image] : []}
                                title={listing.title ?? ""}
                                address={`${listing.number ?? ""} ${listing.road ?? ""} ${listing.city ?? ""} ${listing.postcode ?? ""}, ${listing.country ?? ""}`}
                                description={listing.description ?? ""}
                                price={listing.price ?? 0}
                                guests={listing.guests ?? 1}
                                bedrooms={listing.bedrooms ?? 1}
                                bathrooms={listing.bathrooms ?? 1}
                                onClick={() => handleCardClick(listing.idLogement ?? 0)}
                            />
                        ))
                        : Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
                </div>
            </div>
        </div>
    );
}

export default Home;