import dotenv from 'dotenv';
dotenv.config();

import createServer from './server.js'

const port = process.env.PORT || 8080;

const server = createServer();

server.listen(port);