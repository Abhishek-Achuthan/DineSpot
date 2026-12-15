export interface IRemoveRestaurantService {
    execute(id:number):Promise<boolean>
}