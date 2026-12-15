import type { RestaurantEntity } from "../../../domain/RestaurantEntity.js";
import type { PaginatedResult } from "../../../types/types.js";
import type { GetAllRestaurantDTO } from "../../dtos/restaurantDTO.js";

export interface IFindAllRestaurantService {
    execute(data:GetAllRestaurantDTO):Promise<PaginatedResult<RestaurantEntity>>
}