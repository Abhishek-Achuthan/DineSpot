import { Errors } from "../constants/errors.js";
import type { RestaurantEntity } from "../domain/RestaurantEntity.js";
import type { IRestaurantRepository } from "../interfaces/repositories/IRestaurantRepository.js";
import type { IUpdateRestaurantService } from "../interfaces/service/IUpdateRestaurantService.js";

export class UpdateRestaurantService implements IUpdateRestaurantService {
    constructor(private readonly _restaurantRepo : IRestaurantRepository){}

    async execute(id:number,data: Partial<RestaurantEntity>): Promise<RestaurantEntity | null> {
        let result = await this._restaurantRepo.update(id,data);
        if(!result) throw new Error(Errors.Restaurant.NOTFOUND);
        return result
    }
}