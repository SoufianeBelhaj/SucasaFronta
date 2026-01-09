import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from "react-leaflet";
import { Search } from "lucide-react";

import type { FormErrors } from "../../../pages/Host/AddListing/AddListing";

import type { OSMObject } from "../../../types/osmObject";
import type { Listing } from "../../../types/listing";

import styles from "./location.module.css";

function ChangeView({ center }: { center: [number, number] }) {
    const map = useMap();
    useEffect(() => {
        if (center) {
            map.flyTo(center, undefined, { duration: 1.5 });
        }
    }, [center, map]);
    return null;
}

interface PropsType {
    formData: Listing;
    onMapClick: (lat: number, lon: number) => void;
    suggestions: OSMObject[];
    onSuggestionClick: (o: OSMObject) => void;
    loading: boolean;
    query: string;
    setQuery: React.Dispatch<React.SetStateAction<string>>;
    onSearch: (value: string) => void;
    handleTextChange: (
        e: ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => void;
    errors: FormErrors;
}

const Location = ({
    formData,
    onSuggestionClick,
    query,
    setQuery,
    onMapClick,
    suggestions,
    loading,
    onSearch,
    handleTextChange,
    errors
}: PropsType) => {
    const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);
    const dropDownRef = useRef<HTMLUListElement | null>(null);
    const DEFAULT_CENTER: [number, number] = [48.8566, 2.3522]; // Paris

    function LocationMarker() {
        useMapEvents({
            click(e) {
                const { lat, lng } = e.latlng;
                onMapClick(lat, lng);
            },
        });
        if (!formData.lat || !formData.lon) return null;

        return <Marker position={[formData.lat, formData.lon]} />;
    }

    function handleSuggestionClick(s: OSMObject) {
        setQuery(s.display_name);
        onSuggestionClick(s);
        setIsSuggestionsOpen(false);
    }

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (dropDownRef.current && !dropDownRef.current.contains(e.target as Node)) {
                setIsSuggestionsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <>
            <h3 className={styles.title}>Indiquez l'emplacement de votre propriété</h3>
            <p className={styles.subtitle}>
                Sélectionnez la localisation exacte sur la carte
            </p>
            <div className={styles.container}>
                {/* Left: Search + Map */}
                <div className={styles.leftColumn}>
                    <div className={`${styles.mapContainer} ${errors.coord ? styles.errorInput : ""}`}>
                        <div
                            onClick={(e) => e.stopPropagation()}
                            onMouseDown={(e) => e.stopPropagation()}
                            onDoubleClick={(e) => e.stopPropagation()}
                            className={styles.searchContainer}>
                            <div className={styles.searchWrapper}>
                                <Search className={styles.searchIcon} size={18} />
                                <input
                                    type="text"
                                    name="location"
                                    value={query}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        setQuery(value);
                                        setIsSuggestionsOpen(true);
                                        onSearch(value);
                                    }}
                                    placeholder="Ex: 10 rue de la Paix, Paris"
                                    className={styles.searchInput}
                                />
                            </div>

                            {isSuggestionsOpen && (
                                <ul className={styles.suggestions} ref={dropDownRef}>
                                    {loading && <li className={styles.loading}>Chargement...</li>}
                                    {suggestions.map((s, i) => (
                                        <li key={i} onClick={() => handleSuggestionClick(s)}>
                                            {s.display_name}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <MapContainer
                            center={
                                formData.lat && formData.lon
                                    ? [formData.lat, formData.lon]
                                    : DEFAULT_CENTER
                            }
                            zoom={formData.lat && formData.lon ? 15 : 5}
                            className={styles.map ?? ""}>
                            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                            <LocationMarker />
                            {formData.lat && formData.lon && (
                                <ChangeView center={[formData.lat, formData.lon]} />
                            )}
                            {!formData.lat && !formData.lon && (
                                <div className={styles.mapHint}>
                                    Cliquez sur la carte pour sélectionner un emplacement
                                </div>
                            )}
                        </MapContainer>
                    </div>
                    {errors.coord && (
                        <span className={styles.errorText}>
                            {errors.coord}
                        </span>
                    )}
                </div>

                {/* Right: Detailed Inputs */}
                <div className={styles.rightColumn}>
                    <div className={styles.formSection}>
                        <label>Pays</label>
                        <input
                            type="text"
                            name="country"
                            className={errors.country ? styles.errorInput : ""}
                            value={formData.country || ""}
                            disabled={!formData.lat || !formData.lon}
                            onChange={handleTextChange} />
                        {errors.country && (
                            <span className={styles.errorText}>
                                {errors.country}
                            </span>
                        )}
                    </div>

                    <div className={styles.formSection}>
                        <label>Ville / Commune / Village</label>
                        <input
                            type="text"
                            name="city"
                            value={formData.city}
                            disabled={!formData.lat || !formData.lon}
                            onChange={handleTextChange}
                            className={errors.city ? styles.errorInput : ""}
                        />
                        {errors.city && (
                            <span className={styles.errorText}>
                                {errors.city}
                            </span>
                        )}
                    </div>

                    <div className={styles.formSection}>
                        <label>Rue</label>
                        <input
                            type="text"
                            name="road"
                            value={formData.road || ""}
                            disabled={!formData.lat || !formData.lon}
                            className={errors.road ? styles.errorInput : ""}
                            onChange={handleTextChange} />
                        {errors.road && (
                            <span className={styles.errorText}>
                                {errors.road}
                            </span>
                        )}
                    </div>

                    <div className={styles.formSection}>
                        <label>Numéro</label>
                        <input
                            type="text"
                            name="number"
                            value={formData.number || ""}
                            disabled={!formData.lat || !formData.lon}
                            className={errors.number ? styles.errorInput : ""}
                            onChange={handleTextChange} />
                        {errors.number && (
                            <span className={styles.errorText}>
                                {errors.number}
                            </span>
                        )}
                    </div>

                    <div className={styles.formSection}>
                        <label>Code postal</label>
                        <input
                            type="text"
                            name="postcode"
                            value={formData.postcode || ""}
                            disabled={!formData.lat || !formData.lon}
                            className={errors.postcode ? styles.errorInput : ""}
                            onChange={handleTextChange} />
                        {errors.postcode && (
                            <span className={styles.errorText}>
                                {errors.postcode}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Location;