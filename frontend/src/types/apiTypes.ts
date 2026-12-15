import {type  Restaurant } from "./restaurantType";

//input types
export type PagainatedResponse<T> = {
    data:T[];
    total:number;
    currentPage :number;
    limit:number;
    totalPages:number;
}


export type ApiResponse<T> = {
    success: boolean;
    message?: string;
    statusCode: number;
    data?: T;
};

export interface RestaurantInput {
    restaurant_name: string;
    address: string;
    contact: string;
}

export interface PaginationInput {
    limit:number;
    page :number;
    query?:string;
}

export type UpdateRestaurantInput = Partial<RestaurantInput>;


//response types

export type GetAllRestaurantResponse = PagainatedResponse<Restaurant>;
export type GetAllRestaurantApiResponse = ApiResponse<GetAllRestaurantResponse>;
export type CreateRestaurantApiResponse = ApiResponse<Restaurant>
export type GetRestaurantApiResponse = ApiResponse<Restaurant>
export type UpdateRestaurantApiResponse = ApiResponse<Restaurant>








