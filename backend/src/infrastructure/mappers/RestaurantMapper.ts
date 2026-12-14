import type { RestaurantEntity } from "../../domain/RestaurantEntity.js";
import type RestaurantModel from "../models/RestaurantModel.js";

export function toRestaurantEntity (record:RestaurantModel):RestaurantEntity {
    return {
        id:record.id,
        restaurantName:record.restaurant_name,
        address:record.address,
        contact:record.contact,
        createdAt:record.createdAt,
        updatedAt:record.updatedAt
    }
}




