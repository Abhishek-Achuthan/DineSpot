export interface IBaseRepository<T, C, U = Partial<T>> {
    create(data: C): Promise<T>;
    findById(id: number): Promise<T | null>;
    findAll(): Promise<T[]>;
    delete(id: number): Promise<boolean>;
    update(id: number, data: U): Promise<T | null>;
}
