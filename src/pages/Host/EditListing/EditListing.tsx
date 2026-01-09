import { useState, type ChangeEvent, type FormEvent, useMemo, lazy, Suspense, type ComponentType, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { AirVent, ParkingCircle, WavesLadder, Wifi } from "lucide-react";
import { debounce } from "lodash";

import LoadingPopup from "../../../components/LoadingPopup/LoadingPopup";
import Stepper from "../../../components/Stepper/Stepper";

import { amenitiesQuery } from "../../../queries/amenitiesQuery";
import { osmAddressReverseQuery } from "../../../queries/osmAddressReverseQuery";
import { osmAddressQuery } from "../../../queries/osmAddressQuery";
import { updateListingMutation } from "../../../queries/updateListingMutation";
import { listingInfoQuery } from "../../../queries/listingInfoQuery";


import type { OSMObject } from "../../../types/osmObject";
import type { Listing } from "../../../types/listing";

import "leaflet/dist/leaflet.css";
import styles from "./editListing.module.css";

const Type = lazy(() => import("../../../components/Steps/Type/Type"));
const Images = lazy(() => import("../../../components/Steps/Images/Images"));
const Informations = lazy(() => import("../../../components/Steps/Informations/Informations"));
const Location = lazy(() => import("../../../components/Steps/Location/Location"));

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

export default function EditListing() {
    const { id } = useParams();
    const { data: listing } = useQuery({ ...listingInfoQuery(id ?? ""), enabled: !!id });

    const queryClient = useQueryClient();
    const [suggestions, setSuggestions] = useState<OSMObject[]>([]);
    const [loading, setLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState<Listing>(listing ?? {});
    const [query, setQuery] = useState("");
    const [errors, setErrors] = useState<FormErrors>({});
    const [currentStep, setCurrentStep] = useState(0);
    const navigate = useNavigate();
    const { data: amenities } = useQuery(amenitiesQuery());

    if (amenities) {
        for (var i = 0; i < amenities.length; i++) {
            const val = amenities[i];
            if (val) {
                switch (val.id) {
                    case 1:
                        val.icon = <Wifi />;
                        break;

                    case 2:
                        val.icon = <ParkingCircle />;
                        break;

                    case 3:
                        val.icon = <AirVent />;
                        break;

                    case 4:
                        val.icon = <WavesLadder />;
                        break;

                    default:
                        break;
                }
                amenities[i] = val;
            }

        }
    }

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
                newVal.number = data.address.house_number ? parseInt(data.address.house_number) : NaN;
                newVal.postcode = data.address.postcode ? parseInt(data.address.postcode) : NaN;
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
            newVal.number = s.address.house_number ? parseInt(s.address.house_number) : NaN;
            newVal.postcode = s.address.postcode ? parseInt(s.address.postcode) : NaN;
        }

        setFormData(newVal);
        setQuery(s.display_name || "");
    };

    const fetchSuggestions = async (value: string) => {
        setLoading(true);
        const data = await queryClient.fetchQuery(osmAddressQuery(value));
        setSuggestions(data);
        setLoading(false);
    };

    const debouncedFetch = useMemo(() => debounce(fetchSuggestions, 500), []);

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
            }));

            const images = formData.images ?? [];
            setFormData({ ...formData, images: [...images, ...newFiles] });
            setErrors({});
        }
        e.target.value = "";
    };

    const removeImage = (id: string) => {
        const images = (formData.images ?? []).filter(img => img.id !== id);

        setFormData({ ...formData, images });
    };

    const toggleAmenity = (id: number) => {
        let tmpValue = formData.amenities ?? [];
        if (tmpValue.includes(id))
            tmpValue = tmpValue.filter(i => i !== id)
        else
            tmpValue = [...tmpValue, id];

        formData.amenities = tmpValue;
        setFormData(formData);
    };

    // -------------------- Validation --------------------
    const validateStep = (): boolean => {
        const stepErrors: FormErrors = {};

        switch (currentStep) {
            case 0:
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
        { id: 1, value: "Chambre" },
        { id: 2, value: "Appartement" },
        { id: 3, value: "Maison" },
        { id: 4, value: "Villa" },
    ];

    const handleTypeSelect = (id: number) => {
        setFormData({ ...formData, propertyType: id })
        handleNext();
    }

    const updateMutation = useMutation({
        ...updateListingMutation(),
        onSuccess: () => {
            setIsSubmitting(false);
            navigate("/host/listings");
        },
        onError: () => setIsSubmitting(false),
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        if (!validateStep()) return;
        updateMutation.mutate(formData);
    };

    useEffect(() => {
        if(listing)
            setFormData(listing);
    },[listing]);

    // -------------------- Steps --------------------
    const stepsConfig: StepConfig[] = [
        { label: "Type", component: Type, props: { types: TYPES, onTypeSelect: handleTypeSelect, selectedType: formData.propertyType } },
        { label: "Détails", component: Informations, props: { formData, handleTextChange, amenities, toggleAmenity, errors } },
        { label: "Adresse", component: Location, props: { formData, onMapClick: fetchAddress, onSuggestionClick: handleSuggestionClick, suggestions, loading, query, setQuery, onSearch: debouncedFetch, handleTextChange, errors } },
        { label: "Photos", component: Images, props: { images: formData.images ?? [], removeImage, handleFileChange, errors } },
    ];

    const step = stepsConfig[currentStep];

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
                    {currentStep < stepsConfig.length - 1 && <button type="button" className={styles.navButton} onClick={handleNext}>Suivant</button>}
                    {currentStep === stepsConfig.length - 1 && <button type="submit" className={styles.navButton}>Confirmer</button>}
                </div>
            </form>
            <LoadingPopup open={isSubmitting} />
        </div>
    );
}