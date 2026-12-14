import type { RestaurantEntity } from "../domain/RestaurantEntity.js";
import type { IRestaurantRepository } from "../interfaces/repositories/IRestaurantRepository.js";
import type { ICreateRestaurantService } from "../interfaces/service/ICreateRestaurantService.js";
import type { CreateRestaurantInput } from "../types/RestaurantTypes.js";

export class CreateRestaurantService implements ICreateRestaurantService {
    constructor(private readonly restaurantRepo :IRestaurantRepository){}

    async execute(data: CreateRestaurantInput): Promise<RestaurantEntity> {
        let result =await this.restaurantRepo.create(data);
        return result
    }
}