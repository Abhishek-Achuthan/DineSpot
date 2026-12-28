import type { RestaurantEntity } from '../../domain/RestaurantEntity.js';
import type RestaurantModel from '../models/RestaurantModel.js';

export function toRestaurantEntity(record: RestaurantModel): RestaurantEntity {
    return {
        id: record.id,
        restaurantName: record.restaurant_name,
        address: record.address
            ? {
                  id: record.address.id,
                  street: record.address.street,
                  city: record.address.city,
                  state: record.address.state,
                  postalCode: record.address.postal_code,
                  country: record.address.country,
              }
            : null,
        contacts: (record.contacts ?? []).map((contact) => ({
            id: contact.id,
            contactType: contact.contact_type,
            contactValue: contact.contact_value,
            isPrimary: contact.is_primary,
        })),
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
    };
}
