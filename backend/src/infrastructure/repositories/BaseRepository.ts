import { Model, type ModelStatic, type CreationAttributes } from "sequelize";
import type { IBaseRepository } from "../../application/interfaces/repositories/IBaseRepository.js";



export class BaseRepository<T, M extends Model, C extends CreationAttributes<M> = CreationAttributes<M>> implements IBaseRepository<T, C> {

    constructor(
        protected readonly model: ModelStatic<M>,
        protected readonly toEntity: (record: M) => T
    ) { }

    async create(data: C): Promise<T> {
        const record = await this.model.create(data);
        return this.toEntity(record);
    }

    async delete(id: number): Promise<boolean> {
        const record = await this.model.findByPk(id);
        if (!record) return false; 
        await record.destroy();
        return true;
    }

    async findById(id: number): Promise<T | null> {
        const record = await this.model.findByPk(id);
        return record ? this.toEntity(record) : null;
    }

    async update(id: number, data: Partial<T>): Promise<T | null> {
        const record = await this.model.findByPk(id);
        if (!record) return null;
        await record.update(data);
        return this.toEntity(record);
    }

    async findAll(): Promise<T[]> {
        const records = await this.model.findAll();
        let transformedRecords = records.map((record) => this.toEntity(record));
        return transformedRecords
    }
}