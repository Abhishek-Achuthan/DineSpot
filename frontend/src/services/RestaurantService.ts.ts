import { restaurantApi } from "../api/restaurantApi";
import { apiClient } from "../config/axiosConfig";
import type { PaginationInput, RestaurantInput, UpdateRestaurantInput } from "../types/apiTypes";

export class RestaurantService {

    static async getRestaurant(id:string){
        const data = await apiClient.get(restaurantApi.GET_RESTAURANT(id));
        return data;
    }

    static async getAllRestaurant(input:PaginationInput) {
        const data = await apiClient.get(restaurantApi.GET_ALL_RESTAURANTS(input));
        return data;
    }

    static async removeRestaurant(id:string) {
        await apiClient.delete(restaurantApi.REMOVE_RESTAURANT(id));
    }

    static async createRestaurant(input: RestaurantInput){
        const data = await apiClient.post(restaurantApi.CREATE_RESTAURANT,input);
        return data;
    }

    static async updateRestaurant(id:string,input: UpdateRestaurantInput ) {
        const data = await apiClient.patch(restaurantApi.UPDATE_RESTAURANT(id),input);
        return data
    }
}


