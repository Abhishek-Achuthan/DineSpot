import type { RestaurantEntity } from "../../domain/RestaurantEntity.js";
import type { IRestaurantRepository } from "../../application/interfaces/repositories/IRestaurantRepository.js";
import RestaurantModel from "../models/RestaurantModel.js";
import type { CreateRestaurantInput } from "../../types/RestaurantTypes.js";
import { BaseRepository } from "./BaseRepository.js";
import { toRestaurantEntity } from "../mappers/RestaurantMapper.js";
import type { PaginatedResult } from "../../types/types.js";
import { Op } from "sequelize";

export class RestaurantRepository extends BaseRepository<RestaurantEntity, RestaurantModel, CreateRestaurantInput> implements IRestaurantRepository {
    constructor(model: typeof RestaurantModel) {
        super(model, toRestaurantEntity)
    }

    async findPaginated(page: number, limit: number, query?: string): Promise<PaginatedResult<RestaurantEntity>> {
        let skip = (page - 1) * limit;
        let { count, rows } = await this.model.findAndCountAll({
            where: query ? {
                [Op.or]: [
                    {
                        restaurant_name: {
                            [Op.iLike]: `%${query}%`
                        }
                    },
                    {
                        address: {
                            [Op.iLike]: `%${query}%`
                        }
                    },
                    {
                        contact: {
                            [Op.iLike]: `%${query}%`
                        }
                    }]
            } : {},
            order: [['id', 'ASC']],
            limit,
            offset: skip
        });

        const totalPages = Math.ceil(count / limit);
        let data = rows.map((row) => this.toEntity(row));
        return {
            data,
            total: count,
            totalPages,
            currentPage: page,
            limit
        }
    }
}