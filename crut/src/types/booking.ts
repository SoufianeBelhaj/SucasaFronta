export interface Booking {
    id: number;
    listingId: number;
    userId: number;
    totalPrice: number;
    start: string; 
    end: string;
    status: string;
}