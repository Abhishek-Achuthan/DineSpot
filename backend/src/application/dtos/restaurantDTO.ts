import type { AddressInput, ContactInput } from '../../types/RestaurantTypes.js';

export interface CreateRestaurantDTO {
    restaurant_name: string;
    address: AddressInput;
    contacts: ContactInput[];
}

export interface UpdateRestaurantDTO {
    restaurant_name?: string | undefined;
    address?: Partial<AddressInput> | undefined;
    contacts?: ContactInput[] | undefined;
}

export interface GetAllRestaurantDTO {
    page: number;
    limit: number;
    query?: string | undefined;
}
