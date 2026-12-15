import { RestaurantService } from "../services/RestaurantService.ts"
import { useAsyncOperation } from "./useAsyncOperation.tsx";

export function useDeleteHook() {
    const { execute, loading, error } = useAsyncOperation(
        (id: string) => RestaurantService.removeRestaurant(id)
    );

    return { deleteRestaurant: execute, loading, error }
}
