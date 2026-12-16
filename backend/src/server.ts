import express, { type Response } from 'express';
import restaurantRoute from './infrastructure/routes/RestaurantRoutes.js'
import http from 'http';
import { Routes } from './constants/routes.js';
import cors from 'cors'

const app = () => {
    const app = express();

    app.use(cors())

    app.use(express.json());

    app.use(Routes.Restaurant.base,restaurantRoute.getRouter())

    app.get('/health',(_,res:Response)=>{
        res.status(200).send({success:true});
    });

    const server = http.createServer(app);

    server.on('listening',()=> {
        console.info(`Server listening on port ${process.env.PORT}`);
    })

    return server;
};

export default app;

