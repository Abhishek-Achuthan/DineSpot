export interface IBaseRepository<T,C> {
    create(data:C):Promise<T>;
    findById(id:number):Promise<T | null>;
    findAll():Promise<T[]>;
    delete(id:number):Promise<boolean>
    update(id:number,data:Partial<T>):Promise<T | null>
}