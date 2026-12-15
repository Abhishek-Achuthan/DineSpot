import { Router } from "express"
import { Routes } from "../../constants/routes.js"
import { restaurantController } from "../../container/index.js"
import type { RestaurantController } from "../controllers/RestaurantController.js"

class RestaurantRoutes {
    private readonly router : Router
    private readonly _restaurantController : RestaurantController
    constructor() {
        this.router = Router()
        this._restaurantController = restaurantController;
        this._getRoutes();
    }

    private _getRoutes() {
        this.router.route(Routes.Restaurant.root)
        .post(this._restaurantController.handleCreateRestaurant.bind(this._restaurantController))
        .get(this._restaurantController.handleFindAllRestaurant.bind(this._restaurantController));

        this.router.route(Routes.Restaurant.root_with_id)
        .patch(this._restaurantController.handleUpdateRestaurant.bind(this._restaurantController))
        .delete(this._restaurantController.handleRemoveRestaurant.bind(this._restaurantController))
        .get(this._restaurantController.handleFindRestaurantService.bind(this._restaurantController));

    }

    public getRouter() {
        return this.router;
    }
}

export default new RestaurantRoutes()