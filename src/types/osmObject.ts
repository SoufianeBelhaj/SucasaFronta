export interface OSMObject {
    address: {
        borough?: string;
        city?: string;
        town?: string;
        village?: string;
        house_number?: string;
        country?: string;
        country_code?: string;
        neighbourhood?: string;
        postcode?: string;
        road?: string;
        shop?: string;
        suburb?: string;
    };
    addresstype: string;
    boundingbox: string[];
    category: string;
    display_name: string;
    importance: number;
    lat: string;
    licence: string;
    lon: string;
    name: string;
    osm_id: number;
    osm_type: string;
    place_id: number;
    place_rank: number;
    type: string;
}