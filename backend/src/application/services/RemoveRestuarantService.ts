import type { IRestaurantRepository } from "../interfaces/repositories/IRestaurantRepository.js";
import type { IRemoveRestaurantService } from "../interfaces/service/IRemoveRestaurantService.js";

export class RemoveRestaurantSerice implements IRemoveRestaurantService {
    constructor(private readonly _restaurantRepo : IRestaurantRepository){}
    async execute(id: number): Promise<boolean> {
        const result = await this._restaurantRepo.delete(id);
        return result;       
    }
}