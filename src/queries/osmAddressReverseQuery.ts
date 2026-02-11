import type { QueryFunctionContext } from "@tanstack/react-query";
import { osmService } from "../api/osmService";

export const osmAddressReverseQuery = (lat: number, lng: number) => ({
    queryKey: ['osmAddressReverse', lat, lng] as const,
    queryFn: async ({ queryKey }: QueryFunctionContext<readonly [string, number, number]>) => {
        const [, lat, lng] = queryKey;
        return osmService.getAddressReverse(lat, lng);
    }
});
