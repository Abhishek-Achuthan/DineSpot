import { serviceContainer } from "./serviceContainer.js";
import { RestaurantController } from "../infrastructure/controllers/RestaurantController.js";

export const restaurantController =
    new RestaurantController(
        serviceContainer.createRestaurantService,
        serviceContainer.updateRestaurantService,
        serviceContainer.findAllRestaurantService,
        serviceContainer.removeRestaurantService,
        serviceContainer.findRestaurantService
    )

