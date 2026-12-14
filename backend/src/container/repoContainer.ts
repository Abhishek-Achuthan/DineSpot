import RestaurantModel from "../infrastructure/models/RestaurantModel.js";
import { RestaurantRepository } from "../infrastructure/repositories/RestaurantRepository.js";

const restaurantRepository = new RestaurantRepository(RestaurantModel)


export const repoContainer = {
    restaurantRepository
}

