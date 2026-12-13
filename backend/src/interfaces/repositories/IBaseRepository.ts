export interface IBaseRepository<T> {
    create():Promise<T>;
    findById():Promise<T | null>;
    findAll():Promise<T[]>;
    delete():Promise<boolean>
    update(id:string,data:Partial<T>):Promise<T>
}