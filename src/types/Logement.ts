import type {Amenity} from "./Amenity.ts";
import type {BailleurDTO} from "./BailleurDTO.ts";

export interface Logement{
    idLogement?: number;
    title?: string;
    description?: string;
    image?: string; // Main image
    images?: string[]; // Array of image paths for backend
    price?: number;
    guests?: number;
    bedrooms?: number;
    bathrooms?: number;
    lat?: number;
    lon?: number;
    country?: string;
    city?: string;
    town?: string;
    village?: string;
    road?: string;
    number?: number;
    postcode?: string;
    typeLogement?: string;
    bailleur?: BailleurDTO;
    amenities?: Amenity[];
}