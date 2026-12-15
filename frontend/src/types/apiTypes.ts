export interface RestaurantInput {
    restaurant_name: string;
    address: string;
    contact: string;
}

export type UpdateRestaurantInput = Partial<RestaurantInput>;

export interface PaginationInput {
    limit:number;
    page :number;
    query?:string;
}