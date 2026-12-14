import { Router } from "express"

export class RestaurantRoutes {
    private readonly route : Router
    constructor() {
        this.route = Router()
    }

    private _getRoutes() {
        this.route.post('/')
    }
}