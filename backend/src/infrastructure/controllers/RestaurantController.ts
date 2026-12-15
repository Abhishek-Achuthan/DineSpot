import type { NextFunction, Request, Response } from "express";
import type { ICreateRestaurantService } from "../../application/interfaces/service/ICreateRestaurantService.js";
import type { IUpdateRestaurantService } from "../../application/interfaces/service/IUpdateRestaurantService.js";
import { responseFormatter } from "../../utils/responseFormatter.js";
import { HTTP_STATUS } from "../../constants/httpStatusCode.js";
import { Messages } from "../../constants/messages.js";
import { paginationSchema, restaurantSchema, updateRestaurantSchema } from "../../validators/restaurantValidator.js";
import { validateIdSchema } from "../../validators/validateIdSchema.js";
import type { IFindAllRestaurantService } from "../../application/interfaces/service/IFindAllRestaurantService.js";
import type { IRemoveRestaurantService } from "../../application/interfaces/service/IRemoveRestaurantService.js";
import type { IFindRestaurantService } from "../../application/interfaces/service/IFindRestaurantService.js";

export class RestaurantController {
    constructor(
        private readonly _createResaturantService: ICreateRestaurantService,
        private readonly _updateRestaurantService: IUpdateRestaurantService,
        private readonly _findAllRestaurantService: IFindAllRestaurantService,
        private readonly _removeRestaurantService : IRemoveRestaurantService,
        private readonly _findRestaurantService : IFindRestaurantService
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

    async handleFindAllRestaurant(req:Request,res:Response,next:NextFunction) {
        try {
            const {page,limit,query} = req.query;
            const parsedInputs = paginationSchema.parse({page,limit,query});
            const restaurants = await this._findAllRestaurantService.execute(parsedInputs);
            return responseFormatter(res,HTTP_STATUS.OK,null,restaurants)
        } catch (error) {
            next(error)
        }
    }

    async handleRemoveRestaurant(req:Request,res:Response,next:NextFunction) {
        try {
            const id = validateIdSchema.parse(req.params.id);
            await this._removeRestaurantService.execute(id);
            return responseFormatter(res,HTTP_STATUS.NO_CONTENT);
        } catch (error) {
            next(error)
        }
    }

    async handleFindRestaurantService(req:Request,res:Response,next:NextFunction) {
        try {
            const id = validateIdSchema.parse(req.params.id);
            const restaurant = await this._findRestaurantService.execute(id);
            return responseFormatter(res,HTTP_STATUS.OK,null,restaurant);
        } catch (error) {
            next(error);
        }
    }
}