import type { IBaseRepository } from './IBaseRepository.js';
import type { RestaurantEntity } from '../../../domain/RestaurantEntity.js';
import type { PaginatedResult } from '../../../types/types.js';
import type { CreateRestaurantInput, UpdateRestaurantInput } from '../../../types/RestaurantTypes.js';

export interface IRestaurantRepository
    extends IBaseRepository<RestaurantEntity, CreateRestaurantInput, UpdateRestaurantInput> {
    findPaginated(page: number, limit: number, query?: string): Promise<PaginatedResult<RestaurantEntity>>;
}
