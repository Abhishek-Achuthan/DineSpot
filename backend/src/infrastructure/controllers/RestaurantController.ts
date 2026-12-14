import type { NextFunction, Request, Response } from "express";
import type { ICreateRestaurantService } from "../../application/interfaces/service/ICreateRestaurantService.js";
import type { IUpdateRestaurantService } from "../../application/interfaces/service/IUpdateRestaurantService.js";
import { responseFormatter } from "../../utils/responseFormatter.js";
import { HTTP_STATUS } from "../../constants/httpStatusCode.js";
import { Messages } from "../../constants/messages.js";
import { restaurantSchema, updateRestaurantSchema } from "../../validators/restaurantValidator.js";
import { validateIdSchema } from "../../validators/validateIdSchema.js";

export class RestaurantController {
    constructor(
        private readonly _createResaturantService: ICreateRestaurantService,
        private readonly _updateRestaurantService: IUpdateRestaurantService,
    ) { }

    async handleCreateRestaurant(req: Request, res: Response, next: NextFunction) {
        try {
            const restaurant_data = restaurantSchema.parse(req.body);
            const restaurant = await this._createResaturantService.execute(restaurant_data);
            return responseFormatter(res, HTTP_STATUS.CREATED, Messages.Restaurant.CREATED, restaurant)
        } catch (error) {
            next(error);
        }
    }

    async handleUpdateRestaurant(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params
            const validatedInput = validateIdSchema.parse(id)
            const updateInfo = updateRestaurantSchema.parse(req.body)
            const updatedData = await this._updateRestaurantService.execute(validatedInput, updateInfo);
            return responseFormatter(res, HTTP_STATUS.OK, Messages.Restaurant.UPDATED, updatedData);
        } catch (error) {
            next(error)
        }
    }
}