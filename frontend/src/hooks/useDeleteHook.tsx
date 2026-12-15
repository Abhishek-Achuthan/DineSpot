import { AxiosError } from "axios";
import { RestaurantService } from "../services/RestaurantService.ts"
import { useState } from "react";

export function useDeleteHook() {
    const [error,setError] = useState('');

    const deleteRestaurant = async(id: string) => {
        try {
            setError('');
            await RestaurantService.removeRestaurant(id);
        } catch (error) {
            if(error instanceof AxiosError) {
                setError(error.message);
            }else if(error instanceof Error){
                setError(error.message);
            }
        }
    }

    return {deleteRestaurant,error}
}
