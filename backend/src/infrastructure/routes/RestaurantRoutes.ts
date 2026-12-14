import { Router } from "express"

export class RestaurantRoutes {
    private readonly router : Router
    constructor() {
        this.router = Router()
    }

    private _getRoutes() {
        this.router.route('')
    }
}