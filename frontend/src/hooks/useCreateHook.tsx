import { RestaurantService } from "../services/RestaurantService.ts"
import type { RestaurantInput } from "../types/apiTypes.ts";
import { useAsyncOperation } from "./useAsyncOperation.tsx";

export function useCreateHook() {
    const {execute,loading,error} = useAsyncOperation(
        (data:RestaurantInput) => RestaurantService.createRestaurant(data)
    );

    return {createRestaurant:execute,error,loading}
}
