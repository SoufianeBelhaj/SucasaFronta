import { useCallback, useState } from "react";
import { useNavigate, useSearchParams, useSubmit } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { debounce } from 'lodash';

import PriceRangeSelector, { type PriceRange } from "../../components/PriceRangeSelector/PriceRangeSelector";
import DatePicker, { type DateRange } from "../../components/DatePicker/DatePicker";
import CardSkeleton from "../../components/CardSkeleton/CardSkeleton";
import SearchBar from "../../components/SearchBar/SearchBar";
import RoomsSelector, { type Room } from "../../components/RoomsSelector/RoomsSelector";

import { listingsQuery } from "../../queries/listingsQuery";
import { amenitiesQuery } from "../../queries/amenitiesQuery";
import { listingsPricesQuery } from "../../queries/pricesQuery";

import styles from "./home.module.css";
import ListingCard from "../../components/ListingCard/ListingCard";


function Home() {
    const [urlSearchParams] = useSearchParams();

    const allParamsObject = Object.fromEntries([...urlSearchParams.entries()]);
    const initialQuery = allParamsObject["query"] ?? "";
    const initialStartDate = allParamsObject["start"];
    const initialEndDate = allParamsObject["end"];
    const initialMinPrice = allParamsObject["minPrice"];
    const initialMaxPrice = allParamsObject["maxPrice"];
    const initialAmenities = allParamsObject["amenities"]?.split(",") ?? [];
    const initialRooms = allParamsObject["roomsGuests"]?.split(",").map((guests) => ({ guests: parseInt(guests) })) ?? [{ guests: 2 }];

    const [dateRange, setDateRange] = useState<DateRange>({ start: initialStartDate, end: initialEndDate });
    const [query, setQuery] = useState<string>(initialQuery);
    const [rooms, setRooms] = useState<Room[]>(initialRooms);
    const submit = useSubmit();
    const navigate = useNavigate();


    const { data: listings, isLoading } = useQuery(
        listingsQuery(
            initialQuery,
            initialStartDate,
            initialEndDate,
            initialMinPrice,
            initialMaxPrice,
            initialAmenities
        )
    );
    const { data: prices, isLoading: isListingsPricesLoading } = useQuery(listingsPricesQuery());
    const { data: amenities, isLoading: isAmenitiesLoading } = useQuery(amenitiesQuery());

    const payload: Record<string, number | string> = {};

    if (initialMinPrice) payload.minPrice = parseInt(initialMinPrice);
    if (initialMaxPrice) payload.maxPrice = parseInt(initialMaxPrice);
    if (initialAmenities.length) payload.amenities = initialAmenities.join(",");

    payload.roomsGuests = rooms.map((room) => room.guests).join(",");

    const cb = useCallback(() => {
        if (query) payload.query = query;
        if (dateRange?.start) payload.start = dateRange.start;
        if (dateRange?.end) payload.end = dateRange.end;
        submit(payload, { method: "get" });
    }, [payload, query, dateRange, submit]);

    const updateGuests = (index: number, delta: number) => {
        setRooms((prev) =>
            prev.map((room, i) =>
                i === index
                    ? { ...room, guests: Math.max(1, room.guests + delta) }
                    : room
            )
        );
    };

    const addRoom = () => {
        setRooms((prev) => [...prev, { guests: 1 }]);
    };

    const removeRoom = (index: number) => {
        setRooms((prev) => prev.filter((_, i) => i !== index));
    };

    const toggleAmenity = (id: string) => {
        const newAmenities = initialAmenities.includes(id)
            ? initialAmenities.filter((a) => a !== id)
            : [...initialAmenities, id];
        if (newAmenities.length) payload.amenities = newAmenities.join(",");
        else delete payload.amenities;
        cb();
    };

    const handleRangeChange = (range: PriceRange) => {
        payload.minPrice = range.min;
        payload.maxPrice = range.max;
        cb();
    }

    const handleCardClick = (id: number) => {
        navigate(`/listing/${id}`)
    }

    const debounchedHandleRangeChange = debounce(handleRangeChange, 500);

    if (!amenities) return "Amenities are loading!"

    return (
        <div className={styles["home-container"]}>
            {/* SEARCH BAR */}
            <div className={styles["search-bar-container"]}>
                <SearchBar
                    query={query}
                    onQueryChange={setQuery}
                />
                <DatePicker
                    value={dateRange}
                    onChange={setDateRange}
                    collapsible
                />
                <RoomsSelector
                    rooms={rooms}
                    addRoom={addRoom}
                    removeRoom={removeRoom}
                    updateGuests={updateGuests}
                />
                <button
                    className={`${styles["search-button"]} ${isLoading ? styles.disabled : ""}`}
                    onClick={cb}
                >
                    Rechercher
                </button>
            </div>

            {/* CONTENT */}
            <div className={styles["content-layout"]}>
                {/* LEFT FILTER */}
                <aside className={styles["filters"]}>
                    <h3>Filtres</h3>

                    <div className={styles["filter-group"]}>
                        <label>Prix par nuit (€)</label>
                        <PriceRangeSelector
                            prices={prices || []}
                            selectedMin={initialMinPrice ? parseInt(initialMinPrice) : undefined}
                            selectedMax={initialMaxPrice ? parseInt(initialMaxPrice) : undefined}
                            onRangeChange={debounchedHandleRangeChange} />
                    </div>

                    <div className={styles["filter-group"]}>
                        <label>Équipements</label>

                        <div className={styles["amenities-filter"]}>
                            {amenities.map((a) => (
                                <label key={a.id} className={styles["amenity-option"]}>
                                    <input
                                        type="checkbox"
                                        checked={initialAmenities.includes(a.id.toString())}
                                        onChange={() => toggleAmenity(a.id.toString())}
                                    />
                                    <span>{a.displayName}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <button className={styles["apply-filters"]} onClick={cb}>
                        Appliquer
                    </button>
                </aside>

                {/* LISTINGS GRID */}
                <div className={styles.grid}>
                    {!isLoading
                        ? listings?.map((listing) => (
                            <ListingCard
                                key={listing.id}
                                images={listing.images ?? []}
                                title={listing.title ?? ""}
                                address={`${listing.number} ${listing.road} ${listing.city} ${listing.postcode}, ${listing.country}`}
                                description={listing.description}
                                price={listing.price ?? 0}
                                guests={listing.guests ?? 0}
                                bedrooms={listing.bedrooms ?? 0}
                                bathrooms={listing.bathrooms ?? 0}
                                onClick={() => handleCardClick(listing.id ?? 0)}
                            />
                        ))
                        : Array.from({ length: 6 }).map((_, i) => (
                            <CardSkeleton key={i} />
                        ))}
                </div>
            </div>
        </div>
    );
}

export default Home;
