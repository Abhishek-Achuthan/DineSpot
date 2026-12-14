import type { NextFunction, Request, Response } from "express";
import type { ICreateRestaurantService } from "../interfaces/service/ICreateRestaurantService.js";
import type { IUpdateRestaurantService } from "../interfaces/service/IUpdateRestaurantService.js";
import { responseFormatter } from "../utils/responseFormatter.js";
import { HTTP_STATUS } from "../constants/httpStatusCode.js";
import { Messages } from "../constants/messages.js";

export class RestaurantController {
    constructor(
        private readonly _createResaturantService: ICreateRestaurantService,
        private readonly _updateRestaurantService: IUpdateRestaurantService,
    ) { }

    async handleCreateRestaurant(req: Request, res: Response, next: NextFunction) {
        try {
            const restaurant_data = req.body;
            const restaurant = await this._createResaturantService.execute(restaurant_data);
            responseFormatter(res, HTTP_STATUS.CREATED, Messages.Restaurant.CREATED, restaurant)
        } catch (error) {
            next(error);
        }
    }

    async handleUpdateRestaurant(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params
            const updateInfo = req.body;
            const updatedData = await this._updateRestaurantService.execute(Number(id), updateInfo);
            responseFormatter(res, HTTP_STATUS.OK, Messages.Restaurant.UPDATED, updatedData);
        } catch (error) {
            next(error)
        }
    }
}