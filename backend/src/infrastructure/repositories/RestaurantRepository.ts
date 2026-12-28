import { Op } from 'sequelize';
import { sequelize } from '../../config/database.js';
import type { IRestaurantRepository } from '../../application/interfaces/repositories/IRestaurantRepository.js';
import type { RestaurantEntity } from '../../domain/RestaurantEntity.js';
import type { CreateRestaurantInput, UpdateRestaurantInput } from '../../types/RestaurantTypes.js';
import type { PaginatedResult } from '../../types/types.js';
import { AddressModel, RestaurantContactModel, RestaurantModel } from '../models/index.js';
import { toRestaurantEntity } from '../mappers/RestaurantMapper.js';
import { BaseRepository } from './BaseRepository.js';

const RESTAURANT_INCLUDES = [
    { model: AddressModel, as: 'address' },
    { model: RestaurantContactModel, as: 'contacts' },
];

export class RestaurantRepository
    extends BaseRepository<RestaurantEntity, RestaurantModel, CreateRestaurantInput, UpdateRestaurantInput>
    implements IRestaurantRepository
{
    constructor(model: typeof RestaurantModel) {
        super(model, toRestaurantEntity);
    }

    override async create(data: CreateRestaurantInput): Promise<RestaurantEntity> {
        const createdId = await sequelize.transaction(async (transaction) => {
            const restaurant = await this.model.create(
                { restaurant_name: data.restaurant_name },
                { transaction }
            );

            await AddressModel.create(
                {
                    restaurant_id: restaurant.id,
                    street: data.address.street,
                    city: data.address.city,
                    state: data.address.state,
                    postal_code: data.address.postal_code,
                    country: data.address.country,
                },
                { transaction }
            );

            if (data.contacts.length > 0) {
                await RestaurantContactModel.bulkCreate(
                    data.contacts.map((contact) => ({
                        restaurant_id: restaurant.id,
                        contact_type: contact.contact_type,
                        contact_value: contact.contact_value,
                        is_primary: contact.is_primary ?? false,
                    })),
                    { transaction }
                );
            }

            return restaurant.id;
        });

        const record = await this.model.findByPk(createdId, { include: RESTAURANT_INCLUDES });
        if (!record) {
            throw new Error('Failed to load created restaurant');
        }
        return this.toEntity(record);
    }

    override async findById(id: number): Promise<RestaurantEntity | null> {
        const record = await this.model.findByPk(id, { include: RESTAURANT_INCLUDES });
        return record ? this.toEntity(record) : null;
    }

    override async findAll(): Promise<RestaurantEntity[]> {
        const records = await this.model.findAll({
            include: RESTAURANT_INCLUDES,
            order: [['id', 'ASC']],
        });
        return records.map((record) => this.toEntity(record));
    }

    override async update(id: number, data: UpdateRestaurantInput): Promise<RestaurantEntity | null> {
        const updated = await sequelize.transaction(async (transaction) => {
            const restaurant = await this.model.findByPk(id, { transaction });
            if (!restaurant) return null;

            if (data.restaurant_name !== undefined) {
                await restaurant.update({ restaurant_name: data.restaurant_name }, { transaction });
            }

            if (data.address && Object.keys(data.address).length > 0) {
                const existingAddress = await AddressModel.findOne({
                    where: { restaurant_id: id },
                    transaction,
                });

                if (existingAddress) {
                    await existingAddress.update(data.address, { transaction });
                } else {
                    await AddressModel.create(
                        {
                            restaurant_id: id,
                            street: data.address.street ?? '',
                            city: data.address.city ?? '',
                            state: data.address.state ?? '',
                            postal_code: data.address.postal_code ?? '',
                            country: data.address.country ?? '',
                        },
                        { transaction }
                    );
                }
            }

            if (data.contacts !== undefined) {
                await RestaurantContactModel.destroy({
                    where: { restaurant_id: id },
                    transaction,
                });

                if (data.contacts.length > 0) {
                    await RestaurantContactModel.bulkCreate(
                        data.contacts.map((contact) => ({
                            restaurant_id: id,
                            contact_type: contact.contact_type,
                            contact_value: contact.contact_value,
                            is_primary: contact.is_primary ?? false,
                        })),
                        { transaction }
                    );
                }
            }

            return restaurant.id;
        });

        if (updated === null) return null;

        const record = await this.model.findByPk(updated, { include: RESTAURANT_INCLUDES });
        return record ? this.toEntity(record) : null;
    }

    async findPaginated(page: number, limit: number, query?: string): Promise<PaginatedResult<RestaurantEntity>> {
        const skip = (page - 1) * limit;

        let whereClause: Record<string, unknown> = {};
        if (query) {
            const pattern = `%${query}%`;
            const [nameMatches, addressMatches, contactMatches] = await Promise.all([
                this.model.findAll({
                    attributes: ['id'],
                    where: { restaurant_name: { [Op.iLike]: pattern } },
                }),
                AddressModel.findAll({
                    attributes: ['restaurant_id'],
                    where: {
                        [Op.or]: [
                            { street: { [Op.iLike]: pattern } },
                            { city: { [Op.iLike]: pattern } },
                            { state: { [Op.iLike]: pattern } },
                            { postal_code: { [Op.iLike]: pattern } },
                            { country: { [Op.iLike]: pattern } },
                        ],
                    },
                }),
                RestaurantContactModel.findAll({
                    attributes: ['restaurant_id'],
                    where: { contact_value: { [Op.iLike]: pattern } },
                }),
            ]);

            const matchingIds = Array.from(
                new Set([
                    ...nameMatches.map((r) => r.id),
                    ...addressMatches.map((a) => a.restaurant_id),
                    ...contactMatches.map((c) => c.restaurant_id),
                ])
            );

            whereClause = { id: { [Op.in]: matchingIds } };
        }

        const { count, rows } = await this.model.findAndCountAll({
            where: whereClause,
            include: RESTAURANT_INCLUDES,
            distinct: true,
            order: [['id', 'ASC']],
            limit,
            offset: skip,
        });

        const totalPages = Math.ceil(count / limit);
        const data = rows.map((row) => this.toEntity(row));
        return {
            data,
            total: count,
            totalPages,
            currentPage: page,
            limit,
        };
    }
}
