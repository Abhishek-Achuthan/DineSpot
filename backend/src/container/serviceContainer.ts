import { CreateRestaurantService } from "../application/services/CreateRestaurantService.js";
import { UpdateRestaurantService } from "../application/services/UpdateRestaurantService.js";
import { repoContainer } from "./repoContainer.js";


const createRestaurantService = new CreateRestaurantService(repoContainer.restaurantRepository);
const updateRestaurantService = new UpdateRestaurantService(repoContainer.restaurantRepository);


export const serviceContainer = {
    createRestaurantService,
    updateRestaurantService
}

