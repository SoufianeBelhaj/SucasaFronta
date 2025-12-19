import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams, useSubmit, type LoaderFunctionArgs } from "react-router-dom";
import { useQuery, QueryClient, type QueryFunctionContext } from "@tanstack/react-query";
import DatePicker, { type DateRange } from "../../components/DatePicker/DatePicker.tsx";
import CardSkeleton from "../../components/CardSkeleton/CardSkeleton.tsx";
import SearchBar from "../../components/SearchBar/SearchBar.tsx";
import { listingService } from "../../api/listingService.ts";
import "./home.css";

type Room = { guests: number };

const listingsQuery = (address?: string | null, startDate?: string | null, endDate?: string | null) => ({
    queryKey: ['listings', address, startDate, endDate],
    queryFn: async ({ queryKey }: QueryFunctionContext<[
        'listings',
        string | null | undefined,
        string | null | undefined,
        string | null | undefined
    ]>) => {
        const [, address, startDate, endDate] = queryKey;
        return listingService.getListings(startDate, endDate, address);
    }
});

function Home() {
    const [UrlSearchParams] = useSearchParams();

    const initialQuery = UrlSearchParams.get("query");
    const initialStartDate = UrlSearchParams.get("start");
    const initialEndDate = UrlSearchParams.get("end");

    const [dateRange, setDateRange] = useState<DateRange>({ start: initialStartDate, end: initialEndDate });
    const [query, setQuery] = useState<string | null>(initialQuery);
    const [rooms, setRooms] = useState<Room[]>([{ guests: 2 }]);
    const [openRooms, setOpenRooms] = useState(false);
    const roomsRef = useRef<HTMLDivElement | null>(null);
    const submit = useSubmit();
    const totalGuests = rooms.reduce((sum, r) => sum + r.guests, 0);

    const { data: listings, isLoading } = useQuery(listingsQuery(initialQuery, initialStartDate, initialEndDate));

    const cb = useCallback(() => {
        let payload = {};
        if (query)
            payload = { query };
        if (dateRange && dateRange.start)
            payload = { ...payload, start: dateRange.start }
        if (dateRange && dateRange.end)
            payload = { ...payload, end: dateRange.end }

        submit(payload, { method: 'get' });

    }, [query, dateRange, dateRange.start, dateRange.end]);

    const handleQueryChange = (query: string) => {
        setQuery(query);
    };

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

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                roomsRef.current &&
                !roomsRef.current.contains(event.target as Node)
            ) {
                setOpenRooms(false);
            }
        };

        if (openRooms) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [openRooms]);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpenRooms(false);
        };
        document.addEventListener("keydown", handleEsc);
        return () => document.removeEventListener("keydown", handleEsc);
    }, []);


    return (
        <div className="home-container">
            <div className="home-header">
                <h1>Découvrez des logements uniques</h1>
                <p>Trouvez votre prochain séjour parmi nos meilleurs hébergements.</p>
            </div>

            <div className="search-bar-container">
                <SearchBar onQueryChange={handleQueryChange} query={query} />
                <DatePicker value={dateRange} onChange={setDateRange} collapsible={true} />
                <div className="rooms-container" ref={roomsRef}>
                    <button
                        className="rooms-trigger"
                        onClick={() => {
                            cb();
                            setOpenRooms((o) => !o)
                        }}
                    >
                        {rooms.length} room{rooms.length > 1 && "s"} · {totalGuests} guest
                        {totalGuests > 1 && "s"}
                    </button>

                    {openRooms && (
                        <div className="rooms-dropdown">
                            {rooms.map((room, index) => (
                                <div key={index} className="room-row">
                                    <span>Room {index + 1}</span>

                                    <div className="guest-controls">
                                        <button onClick={() => updateGuests(index, -1)}>-</button>
                                        <span>{room.guests}</span>
                                        <button onClick={() => updateGuests(index, 1)}>+</button>
                                    </div>

                                    {rooms.length > 1 && (
                                        <button
                                            className="remove-room"
                                            onClick={() => removeRoom(index)}
                                        >
                                            ✕
                                        </button>
                                    )}
                                </div>
                            ))}

                            <button className="add-room" onClick={addRoom}>
                                + Add room
                            </button>
                        </div>
                    )}
                </div>
                <button className={`search-button ${isLoading ? 'disabled' : ''}`} onClick={cb}>Rechercher</button>
            </div>

            <div className="grid">
                {!isLoading ?
                    listings?.map((listing) => (
                        <div className="card" key={listing.id}>
                            <img src={listing.image} alt={listing.title} />
                            <div className="card-content">
                                <h3>{listing.title}</h3>
                                <p>{listing.location}</p>
                                <p>
                                    <strong>{listing.price} €/nuit</strong>
                                </p>
                                <a href={`/listing/${listing.id}`}>Voir plus</a>
                            </div>
                        </div>
                    )) : Array.from({ length: 6 }).map((_, i) => (
                        <CardSkeleton key={i} />
                    ))}
            </div>
            {/* Optional: Add Tourist Guide Section */}

        </div>
    );
}

export default Home;
