import dotenv from 'dotenv';
dotenv.config();

import createServer from './server.js';
import { sequelize } from './config/database.js';
import './infrastructure/models/index.js';

const port = process.env.PORT || 8080;

async function startServer() {
    await sequelize.authenticate();
    await sequelize.sync();
    const server = createServer();
    server.listen(port);
}

await startServer();