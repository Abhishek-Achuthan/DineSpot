import type { RestaurantEntity } from "../../domain/RestaurantEntity.js";

export interface IUpdateRestaurantService {
    execute(id:number,data:Partial<RestaurantEntity>):Promise<RestaurantEntity | null>
}