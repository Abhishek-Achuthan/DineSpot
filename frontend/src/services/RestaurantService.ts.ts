import { restaurantApi } from "../api/restaurantApi";
import { apiClient } from "../config/axiosConfig";
import type { CreateRestaurantApiResponse, GetAllRestaurantApiResponse, GetRestaurantApiResponse, PaginationInput, RestaurantInput, UpdateRestaurantApiResponse, UpdateRestaurantInput } from "../types/apiTypes";

export class RestaurantService {

    static async getRestaurant(id:string):Promise<GetRestaurantApiResponse>{
        const response = await apiClient.get(restaurantApi.GET_RESTAURANT(id));
        return response.data;
    }

    static async getAllRestaurant(input:PaginationInput):Promise<GetAllRestaurantApiResponse> {
        const response = await apiClient.get(restaurantApi.GET_ALL_RESTAURANTS(input));
        return response.data;
    }

    static async removeRestaurant(id:string) {
        await apiClient.delete(restaurantApi.REMOVE_RESTAURANT(id));
    }

    static async createRestaurant(input: RestaurantInput):Promise<CreateRestaurantApiResponse>{
        const response = await apiClient.post(restaurantApi.CREATE_RESTAURANT,input);
        return response.data;
    }

    static async updateRestaurant(id:string,input: UpdateRestaurantInput ):Promise<UpdateRestaurantApiResponse> {
        const response = await apiClient.patch(restaurantApi.UPDATE_RESTAURANT(id),input);
        return response.data
    }
}


