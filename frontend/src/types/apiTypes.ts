import { type ContactType, type Restaurant } from "./restaurantType";

//input types
export type PagainatedResponse<T> = {
    data: T[];
    total: number;
    currentPage: number;
    limit: number;
    totalPages: number;
};

export type ApiResponse<T> = {
    success: boolean;
    message?: string;
    statusCode: number;
    data?: T;
};

export interface AddressInput {
    street: string;
    city: string;
    state: string;
    postal_code: string;
    country: string;
}

export interface ContactInput {
    contact_type: ContactType;
    contact_value: string;
    is_primary?: boolean;
}

export interface RestaurantInput {
    restaurant_name: string;
    address: AddressInput;
    contacts: ContactInput[];
}

export interface PaginationInput {
    limit: number;
    page: number;
    query?: string;
}

export interface UpdateRestaurantInput {
    restaurant_name?: string;
    address?: Partial<AddressInput>;
    contacts?: ContactInput[];
}

//response types
export type GetAllRestaurantResponse = PagainatedResponse<Restaurant>;
export type GetAllRestaurantApiResponse = ApiResponse<GetAllRestaurantResponse>;
export type CreateRestaurantApiResponse = ApiResponse<Restaurant>;
export type GetRestaurantApiResponse = ApiResponse<Restaurant>;
export type UpdateRestaurantApiResponse = ApiResponse<Restaurant>;
