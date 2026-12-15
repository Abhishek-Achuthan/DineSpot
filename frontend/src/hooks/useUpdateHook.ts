import { useState } from "react";
import type { Restaurant } from "../types/restaurantType";
import { RestaurantService } from "../services/RestaurantService.ts";
import { AxiosError } from "axios";
import type { UpdateRestaurantInput } from "../types/apiTypes.ts";

export function useUpdateHook() {
    const [restaurant, setRestaurant] = useState<Restaurant>();
    const [error, setError] = useState('')

    const updateRestaurant = async (id: string, data: UpdateRestaurantInput) => {
        try {
            setError('');
            const response = await RestaurantService.updateRestaurant(id,data);
            setRestaurant(response.data);
        } catch (error) {
            if(error instanceof AxiosError) {
                setError(error.message)
            }else if(error instanceof Error) {
                setError(error.message);
            }
        }
    }

    return {updateRestaurant,error,restaurant};
}