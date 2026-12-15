import { Errors } from "../../constants/errors.js";
import type { RestaurantEntity } from "../../domain/RestaurantEntity.js";
import type { IRestaurantRepository } from "../interfaces/repositories/IRestaurantRepository.js";
import type { IFindRestaurantService } from "../interfaces/service/IFindRestaurantService.js";

export class FindRestaurantService implements IFindRestaurantService {
    constructor(private readonly _restaurantRepo : IRestaurantRepository){}

    async execute(id: number): Promise<RestaurantEntity | null> {
        const restaurant = await this._restaurantRepo.findById(id);
        if(!restaurant) throw new Error(Errors.Restaurant.NOTFOUND);
        return restaurant;
    }
}