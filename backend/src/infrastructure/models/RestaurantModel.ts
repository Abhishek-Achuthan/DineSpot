import { DataTypes, Model } from 'sequelize'
import type { InferAttributes, InferCreationAttributes, CreationOptional, CreationAttributes } from 'sequelize';
import { sequelize } from '../../config/database.js';

class RestaurantModel extends Model<InferAttributes<RestaurantModel>, InferCreationAttributes<RestaurantModel>> {
    declare id: CreationOptional<number>;
    declare restaurant_name: string;
    declare address: string;
    declare contact: string;
    declare createdAt: CreationOptional<Date>
    declare updatedAt: CreationOptional<Date>
}


RestaurantModel.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    restaurant_name: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING, allowNull: false },
    contact: { type: DataTypes.STRING, allowNull: false },
    createdAt: { type: DataTypes.DATE },
    updatedAt: { type: DataTypes.DATE },
},
    { tableName: 'restaurants', sequelize, timestamps: true ,createdAt:"createdAT",updatedAt:"updatedAt"});
export type RestaurantCreationAttributes = CreationAttributes<RestaurantModel>
export default RestaurantModel;
