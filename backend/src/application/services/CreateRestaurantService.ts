import type { RestaurantEntity } from "../../domain/RestaurantEntity.js";
import type { CreateRestaurantDTO } from "../dtos/restaurantDTO.js";
import type { IRestaurantRepository } from "../interfaces/repositories/IRestaurantRepository.js";
import type { ICreateRestaurantService } from "../interfaces/service/ICreateRestaurantService.js";

export class CreateRestaurantService implements ICreateRestaurantService {
    constructor(private readonly restaurantRepo :IRestaurantRepository){}

    async execute(data: CreateRestaurantDTO): Promise<RestaurantEntity> {
        let result =await this.restaurantRepo.create(data);
        return result
    }
}