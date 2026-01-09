import type { ReactNode } from "react";

export interface Amenity {
    id: number;
    value: string;
    displayName: string;
    icon?: ReactNode;
}