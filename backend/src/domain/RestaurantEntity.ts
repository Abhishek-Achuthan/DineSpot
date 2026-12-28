export type ContactType = 'phone' | 'email';

export interface AddressEntity {
    id: number;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
}

export interface RestaurantContactEntity {
    id: number;
    contactType: ContactType;
    contactValue: string;
    isPrimary: boolean;
}

export interface RestaurantEntity {
    id: number;
    restaurantName: string;
    address: AddressEntity | null;
    contacts: RestaurantContactEntity[];
    createdAt: Date;
    updatedAt: Date;
}
