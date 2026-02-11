import type { ReactNode } from "react";

export interface Amenity {
    idAmenity: number;
    value: string;
    displayName: string;
    icon?: ReactNode;
}
