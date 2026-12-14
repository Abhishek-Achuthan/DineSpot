import type { RestaurantEntity } from "../../../domain/RestaurantEntity.js";
import type { UpdateRestaurantDTO } from "../../dtos/restaurantDTO.js";

export interface IUpdateRestaurantService {
    execute(id:number,data:UpdateRestaurantDTO):Promise<RestaurantEntity | null>
}