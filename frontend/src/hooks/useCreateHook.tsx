import { AxiosError } from "axios";
import { RestaurantService } from "../services/RestaurantService.ts"
import { useState } from "react";
import type { RestaurantInput } from "../types/apiTypes.ts";

export function useCreateHook() {
    const [error,setError] = useState('');

    const createRestaurant = async(data:RestaurantInput) => {
        try {
            setError('');
            await RestaurantService.createRestaurant(data);
        } catch (error) {
            if(error instanceof AxiosError) {
                setError(error.message);
            }else if(error instanceof Error){
                setError(error.message);
            }
        }
    }

    return {createRestaurant,error}
}
