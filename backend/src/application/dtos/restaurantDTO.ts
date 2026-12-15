export interface CreateRestaurantDTO {
    restaurant_name: string;
    address: string;
    contact: string;
}

export interface UpdateRestaurantDTO {
    restaurant_name? : string,
    address?:string,
    contact?:string
}

export interface GetAllRestaurantDTO {
    page: number;
    limit: number;
    query?: string | undefined;
}




