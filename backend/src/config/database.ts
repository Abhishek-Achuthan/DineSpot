import { Sequelize } from "sequelize";
import { Errors } from "../constants/errors.js";

const uri = process.env.URI;

if(!uri) throw new Error(Errors.Database.MISSING_URI);

export const sequelize = new Sequelize(uri);

export async function connectDb():Promise<void> {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully');
    } catch (error) {
        console.error('database:',error);
        throw new Error(Errors.Database.CONNECTION_FAILED);
    }
}


