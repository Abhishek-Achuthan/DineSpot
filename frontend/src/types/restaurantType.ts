export type ContactType = 'phone' | 'email';

export type Address = {
    id: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
};

export type RestaurantContact = {
    id: string;
    contactType: ContactType;
    contactValue: string;
    isPrimary: boolean;
};

export type Restaurant = {
    id: string;
    restaurantName: string;
    address: Address | null;
    contacts: RestaurantContact[];
    createdAt: string;
    updatedAt: string;
};

export type EditRestaurantProp = {
    restaurant: Restaurant;
    onClose: () => void;
    syncUpdate: (updateRestaurant: Restaurant) => void;
};

export type DeleteRestaurantProp = {
    deleteId: string;
    removeRestaurant: (id: string) => void;
    onClose: () => void;
};

export type AddRestaurantProp = {
    onClose: () => void;
    onAdd: () => void;
};
