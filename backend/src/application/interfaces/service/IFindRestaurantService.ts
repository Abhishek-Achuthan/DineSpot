import type { RestaurantEntity } from "../../../domain/RestaurantEntity.js";

export interface IFindRestaurantService {
    execute(id:number):Promise<RestaurantEntity | null> 
}