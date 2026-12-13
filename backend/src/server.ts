import express, { type Response } from 'express';
import http from 'http';

const app = () => {
    const app = express();

    app.use(express.json());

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

