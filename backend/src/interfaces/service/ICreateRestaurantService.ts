import type { RestaurantEntity } from "../../domain/RestaurantEntity.js";
import type { CreateRestaurantInput } from "../../types/RestaurantTypes.js";

export interface ICreateRestaurantService {
    execute(data:CreateRestaurantInput):Promise<RestaurantEntity>
}