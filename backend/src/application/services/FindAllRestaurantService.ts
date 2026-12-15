import type { RestaurantEntity } from "../../domain/RestaurantEntity.js";
import type { PaginatedResult } from "../../types/types.js";
import type { GetAllRestaurantDTO } from "../dtos/restaurantDTO.js";
import type { IRestaurantRepository } from "../interfaces/repositories/IRestaurantRepository.js";
import type { IFindAllRestaurantService } from "../interfaces/service/IFindAllRestaurantService.js";

export class FindAllRestaurantService implements IFindAllRestaurantService {
    constructor(private readonly _restaurantRepo : IRestaurantRepository){}

    async execute(data: GetAllRestaurantDTO): Promise<PaginatedResult<RestaurantEntity>> {
        const result = await this._restaurantRepo.findPaginated(data.page,data.limit,data.query);
        return result;
    }
}