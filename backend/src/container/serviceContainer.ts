import { CreateRestaurantService } from "../application/services/CreateRestaurantService.js";
import { FindAllRestaurantService } from "../application/services/FindAllRestaurantService.js";
import { FindRestaurantService } from "../application/services/FindRestaurantService.js";
import { RemoveRestaurantSerice } from "../application/services/RemoveRestuarantService.js";
import { UpdateRestaurantService } from "../application/services/UpdateRestaurantService.js";
import { repoContainer } from "./repoContainer.js";


const createRestaurantService = new CreateRestaurantService(repoContainer.restaurantRepository);
const updateRestaurantService = new UpdateRestaurantService(repoContainer.restaurantRepository);
const removeRestaurantService = new RemoveRestaurantSerice(repoContainer.restaurantRepository);
const findAllRestaurantService = new FindAllRestaurantService(repoContainer.restaurantRepository);
const findRestaurantService = new FindRestaurantService(repoContainer.restaurantRepository);


export const serviceContainer = {
    createRestaurantService,
    updateRestaurantService,
    removeRestaurantService,
    findAllRestaurantService,
    findRestaurantService
}

