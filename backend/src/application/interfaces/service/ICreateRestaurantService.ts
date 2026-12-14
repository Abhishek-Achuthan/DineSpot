import type { RestaurantEntity } from "../../../domain/RestaurantEntity.js";
import type { CreateRestaurantDTO } from "../../dtos/restaurantDTO.js";

export interface ICreateRestaurantService {
    execute(data:CreateRestaurantDTO):Promise<RestaurantEntity>
}