import { RestaurantService } from "../services/RestaurantService.ts";
import type { UpdateRestaurantInput } from "../types/apiTypes.ts";
import { useAsyncOperation } from "./useAsyncOperation.tsx";

export function useUpdateHook() {

    const { execute, loading, error } = useAsyncOperation(
        (input: { id: string, data: UpdateRestaurantInput }) =>
            RestaurantService.updateRestaurant(input.id, input.data)
    )
    return { updateRestaurant: execute, loading, error }
}