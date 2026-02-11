import { useState, type ChangeEvent, type FormEvent, useMemo, useEffect, lazy, Suspense, type ComponentType } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AirVent, ParkingCircle, WavesLadder, Wifi, UtensilsCrossed, Laptop, WashingMachine, Snowflake, Flame, Tv } from "lucide-react";
import { debounce } from "lodash";

import Stepper from "../../components/Stepper";
import LoadingPopup from "../../components/LoadingPopup";
import useAuth from "../../auth/useAuth";

import { amenitiesQuery } from "../../queries/amenitiesQuery";
import { osmAddressReverseQuery } from "../../queries/osmAddressReverseQuery";
import { osmAddressQuery } from "../../queries/osmAddressQuery";
import { addLogementMutation } from "../../queries/addLogementMutation";

import type { OSMObject } from "../../types/osmObject";
import type { Logement } from "../../types/Logement";
import type { Amenity } from "../../types/Amenity";

import "leaflet/dist/leaflet.css";
import styles from "./styles/addListing.module.css";

const Type = lazy(() => import("../../components/Steps/Type.tsx"));
const Images = lazy(() => import("../../components/Steps/Images.tsx"));
const Informations = lazy(() => import("../../components/Steps/Informations"));
const Location = lazy(() => import("../../components/Steps/Location"));

type StepConfig = {
    label: string;
    component: ComponentType<any>;
    props: Record<string, unknown>;
};

export interface FormErrors {
    images?: string;
    title?: string;
    price?: string;
    guests?: string;
    bedrooms?: string;
    bathrooms?: string;
    propertyType?: string;
    description?: string;
    country?: string;
    city?: string;
    road?: string;
    number?: string;
    postcode?: string;
    coord?: string;
}

// Extended Logement type with additional fields needed for the form
interface LogementFormData extends Logement {
    propertyType?: number;
    images?: Array<{ id: string; path: string; preview?: string }>;
}

function AddListing() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const auth = useAuth();

    // Get dynamic user ID from auth context
    const userId = auth?.user?.idUtilisateur;

    const [suggestions, setSuggestions] = useState<OSMObject[]>([]);
    const [loading, setLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState<LogementFormData>({});
    const [query, setQuery] = useState("");
    const [errors, setErrors] = useState<FormErrors>({});
    const [currentStep, setCurrentStep] = useState(0);

    const { data: amenities } = useQuery(amenitiesQuery());

    // Cleanup object URLs on unmount to prevent memory leaks
    useEffect(() => {
        return () => {
            formData.images?.forEach(img => {
                if (img.preview) {
                    URL.revokeObjectURL(img.preview);
                }
            });
        };
    }, [formData.images]);

    // Process amenities with proper icon mapping based on database IDs
    const processedAmenities = useMemo(() => {
        if (!amenities) return [];

        return amenities.map(val => {
            if (!val) return val;

            const processed = { ...val };
            // Map icons based on actual database IDs
            switch (processed.idAmenity) {
                case 1: // Wi-Fi rapide
                    processed.icon = <Wifi />;
                    break;
                case 2: // Cuisine équipée
                    processed.icon = <UtensilsCrossed />;
                    break;
                case 3: // Espace de travail
                    processed.icon = <Laptop />;
                    break;
                case 4: // Parking gratuit
                    processed.icon = <ParkingCircle />;
                    break;
                case 5: // Lave-linge
                    processed.icon = <WashingMachine />;
                    break;
                case 6: // Climatisation
                    processed.icon = <Snowflake />;
                    break;
                case 7: // Chauffage
                    processed.icon = <Flame />;
                    break;
                case 8: // Télévision
                    processed.icon = <Tv />;
                    break;
                case 9: // Balcon
                    processed.icon = <WavesLadder />; // Using as placeholder
                    break;
                case 10: // Piscine
                    processed.icon = <AirVent />; // Using as placeholder
                    break;
                default:
                    break;
            }
            return processed;
        });
    }, [amenities]);

    // -------------------- Location Helpers --------------------
    const fetchAddress = async (lat: number, lng: number) => {
        try {
            const data = await queryClient.fetchQuery(osmAddressReverseQuery(lat, lng));
            const newVal = { ...formData };
            newVal.lat = parseFloat(data.lat);
            newVal.lon = parseFloat(data.lon);

            if (data.address) {
                newVal.country = data.address.country ?? "";
                newVal.city = data.address.city ? data.address.city :
                    data.address.town ? data.address.town :
                        data.address.village ? data.address.village :
                            "";
                newVal.road = data.address.road ?? "";
                newVal.number = data.address.house_number ? parseInt(data.address.house_number) : undefined;
                newVal.postcode = data.address.postcode ?? "";
            }

            setFormData(newVal);
            setQuery(data.display_name || `${lat}, ${lng}`);
        } catch (error) {
            console.error("Geocoding error:", error);
        }
    };

    const handleSuggestionClick = (s: OSMObject) => {
        const newVal = { ...formData };
        if (s.lat) newVal.lat = parseFloat(s.lat);
        if (s.lon) newVal.lon = parseFloat(s.lon);

        if (s.address) {
            newVal.country = s.address.country ?? "";
            newVal.city = s.address.city ? s.address.city :
                s.address.town ? s.address.town :
                    s.address.village ? s.address.village :
                        "";
            newVal.road = s.address.road ?? "";
            newVal.number = s.address.house_number ? parseInt(s.address.house_number) : undefined;
            newVal.postcode = s.address.postcode ?? "";
        }

        setFormData(newVal);
        setQuery(s.display_name || "");
        setSuggestions([]);
    };

    const fetchSuggestions = async (value: string) => {
        if (!value.trim()) {
            setSuggestions([]);
            return;
        }
        setLoading(true);
        try {
            const data = await queryClient.fetchQuery(osmAddressQuery(value));
            setSuggestions(data);
        } catch (error) {
            console.error("Suggestion fetch error:", error);
            setSuggestions([]);
        } finally {
            setLoading(false);
        }
    };

    const debouncedFetch = useMemo(() => debounce(fetchSuggestions, 500), [queryClient]);

    // -------------------- Form Handlers --------------------
    const handleTextChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        if (name === "bathrooms" ||
            name === "bedrooms" ||
            name === "guests" ||
            name === "number" ||
            name === "price")
            setFormData(prev => ({ ...prev, [name]: parseInt(value) }));
        else
            setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files).map(file => ({
                id: Math.random().toString(36).substring(2, 9),
                path: `/public/${file.name}`,
                preview: URL.createObjectURL(file), // Create preview URL for display
            }));

            const images = formData.images ?? [];
            setFormData({ ...formData, images: [...images, ...newFiles] });
            setErrors({});
        }
        e.target.value = "";
    };

    const removeImage = (id: string) => {
        const imageToRemove = formData.images?.find(img => img.id === id);
        if (imageToRemove?.preview) {
            URL.revokeObjectURL(imageToRemove.preview);
        }

        const images = (formData.images ?? []).filter(img => img.id !== id);
        setFormData({ ...formData, images });
    };

    const toggleAmenity = (amenity: Amenity) => {
        setFormData(prev => {
            const currentAmenities = prev.amenities ?? [];
            const amenityExists = currentAmenities.some(a => a.idAmenity === amenity.idAmenity);

            const newAmenities = amenityExists
                ? currentAmenities.filter(a => a.idAmenity !== amenity.idAmenity)
                : [...currentAmenities, amenity];

            return { ...prev, amenities: newAmenities };
        });
    };

    // -------------------- Validation --------------------
    const validateStep = (): boolean => {
        const stepErrors: FormErrors = {};

        switch (currentStep) {
            case 0:
                if (!formData.propertyType) stepErrors.propertyType = "Type de propriété requis";
                break;

            case 1:
                if (!formData.title || formData.title.trim() === "") stepErrors.title = "Titre requis";
                if (!formData.price || formData.price <= 0) stepErrors.price = "Prix invalide";
                if (!formData.guests || formData.guests <= 0) stepErrors.guests = "Voyageurs requis";
                if (!formData.bedrooms || formData.bedrooms <= 0) stepErrors.bedrooms = "Chambres requis";
                if (!formData.bathrooms || formData.bathrooms <= 0) stepErrors.bathrooms = "Bains requis";
                if (!formData.description || formData.description.trim() === "") stepErrors.description = "Description requise";
                break;

            case 2:
                if (!formData.lat || !formData.lon) stepErrors.coord = "Selectionez l'emplacement sur la carte";
                if (!formData.country || formData.country.trim() === "") stepErrors.country = "Pays requis";
                if ((!formData.city || formData.city.trim() === "") &&
                    (!formData.town || formData.town.trim() === "") &&
                    (!formData.village || formData.village.trim() === "")) stepErrors.city = "Ville/Commune/Village requis(e)";
                if (!formData.road || formData.road.trim() === "") stepErrors.road = "Rue requis";
                if (!formData.number) stepErrors.number = "Numéro requis";
                if (!formData.postcode) stepErrors.postcode = "Code postale requis";
                break;

            case 3:
                if (!formData.images || formData.images.length <= 0) stepErrors.images = "Images requise";
                break;

            default:
                break;
        }

        setErrors(stepErrors);
        return Object.keys(stepErrors).length === 0;
    };

    const handleNext = () => {
        if (validateStep()) {
            setCurrentStep(s => Math.min(s + 1, stepsConfig.length - 1));
        }
    };

    const handleBack = () => setCurrentStep(s => Math.max(s - 1, 0));

    const TYPES = [
        { id: 1, value: "Solo" },      // Maps to SOLO
        { id: 2, value: "Colocation" }, // Maps to COLOC
        { id: 3, value: "Famille" },   // Maps to FAMILLE
    ];

    const handleTypeSelect = (id: number) => {
        setFormData(prev => ({ ...prev, propertyType: id }));
        handleNext();
    };

    const addMutation = useMutation({
        ...addLogementMutation(),
        onSuccess: () => {
            setIsSubmitting(false);
            navigate("/host/listings");
        },
        onError: () => setIsSubmitting(false),
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!validateStep()) {
            setIsSubmitting(false);
            return;
        }

        // Check if user is logged in
        if (!userId) {
            alert("Vous devez être connecté pour créer une annonce");
            setIsSubmitting(false);
            return;
        }

        setIsSubmitting(true);

        // Convert images array to string array of paths
        const imagePaths = formData.images?.map(img => img.path) || [];

        const payload = {
            listing: {
                ...formData,
                image: imagePaths.length > 0 ? imagePaths[0] : undefined, // First image as main
                images: imagePaths, // All images as array
            },
            userId: userId, // Now using dynamic userId from auth
            typeId: formData.propertyType!
        };

        addMutation.mutate(payload);
    };

    // -------------------- Steps --------------------
    const stepsConfig: StepConfig[] = [
        { label: "Type", component: Type, props: { types: TYPES, onTypeSelect: handleTypeSelect } },
        { label: "Détails", component: Informations, props: { formData, handleTextChange, amenities: processedAmenities, toggleAmenity, errors } },
        { label: "Adresse", component: Location, props: { formData, onMapClick: fetchAddress, onSuggestionClick: handleSuggestionClick, suggestions, loading, query, setQuery, onSearch: debouncedFetch, handleTextChange, errors } },
        { label: "Photos", component: Images, props: { images: formData.images ?? [], removeImage, handleFileChange, errors } },
    ];

    const step = stepsConfig[currentStep];

    // Show loading state while fetching user
    if (auth?.isPending) {
        return <div className={styles.pageContainer}>Chargement...</div>;
    }

    // Show error if user fetch failed
    if (auth?.error) {
        return <div className={styles.pageContainer}>Erreur de chargement de l'utilisateur</div>;
    }

    // Redirect or show message if no user is logged in
    if (!userId) {
        return <div className={styles.pageContainer}>Veuillez vous connecter pour créer une annonce</div>;
    }

    if (!step) return null;

    const { component: StepComponent, props } = step;

    return (
        <div className={styles.pageContainer}>
            <Stepper steps={stepsConfig.map(s => s.label)} currentStep={currentStep} />

            <form className={styles.formCard} onSubmit={handleSubmit}>
                <Suspense fallback={<p>Loading step...</p>}>
                    <StepComponent {...props} />
                </Suspense>

                <div className={styles.navButtonsContainer}>
                    {currentStep !== 0 && <button type="button" className={styles.navButton} onClick={handleBack}>Retour</button>}
                    {currentStep !== 0 && currentStep < stepsConfig.length - 1 && <button type="button" className={styles.navButton} onClick={handleNext}>Suivant</button>}
                    {currentStep === stepsConfig.length - 1 && <button type="submit" className={styles.navButton}>Publier</button>}
                </div>
            </form>
            <LoadingPopup open={isSubmitting} />
        </div>
    );
}

export default AddListing;