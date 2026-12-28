import type { ContactType } from '../domain/RestaurantEntity.js';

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
    is_primary?: boolean | undefined;
}

export interface CreateRestaurantInput {
    restaurant_name: string;
    address: AddressInput;
    contacts: ContactInput[];
}

export interface UpdateRestaurantInput {
    restaurant_name?: string | undefined;
    address?: Partial<AddressInput> | undefined;
    contacts?: ContactInput[] | undefined;
}
