import type { ImageFile } from "../components/Steps/Images/Images";

export interface Listing {
    id?: number;
    images?: ImageFile[];
    title?: string;
    price?: number;
    description?: string;
    propertyType?: number;
    guests?: number;
    bedrooms?: number;
    bathrooms?: number;
    lon?: number;
    lat?: number;
    country?: string;
    city?: string;
    town?: string;
    village?: string;
    road?: string;
    number?: number;
    postcode?: number;
    amenities?: number[];
}